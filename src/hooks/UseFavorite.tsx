import { useDispatch, useSelector } from 'react-redux';
import {
  actualHost,
  favoriteAdd,
  favoriteRemove,
  favoriteRequestHeaders,
  formatErrorMessage,
} from '../features/auth/authSlice';
import { AppDispatch } from '../app/store';
import {
  nameValidation,
  posterPathValidation,
  showIdValidation,
  voteAverageValidation,
  FAVORITE_VALIDATION_MESSAGES,
  maxFavoritesValidation,
} from '../utils/favoriteValidation';
import { RootState } from '../typescript/types';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';

type ShowData = {
  name: string;
  vote_average?: number;
  poster_path?: string | null;
};

export function useFavorite() {
  const dispatch: AppDispatch = useDispatch();
  const { favorites } = useSelector((state: RootState) => state.auth);

  interface IAddFavoriteProps {
    showData: ShowData;
    favoriteId: string;
    setLoadingFavorite: React.Dispatch<React.SetStateAction<boolean>>;
  }

  interface IRemoveFavoriteFromDbProps {
    showId: string;
    setLoadingFavorite: React.Dispatch<React.SetStateAction<boolean>>;
  }

  const removeFavoriteFromDb = async ({
    showId,
  }: IRemoveFavoriteFromDbProps) => {
    try {
      const response = await axios.post(
        actualHost + '/favorite/remove',
        { showId },
        {
          headers: favoriteRequestHeaders(),
        }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        formatErrorMessage(error?.response?.data ?? error?.message)
      );
    }
  };

  const addFavoriteDb = async ({ showData, favoriteId }: IAddFavoriteProps) => {
    try {
      const response = await axios.post(
        actualHost + '/favorite/add',
        { ...showData, showId: favoriteId },
        {
          headers: favoriteRequestHeaders(),
        }
      );
      // Plain JSON only — full AxiosResponse (headers, etc.) is not Redux-serializable
      return response.data;
    } catch (error: any) {
      throw new Error(
        formatErrorMessage(error?.response?.data ?? error?.message)
      );
    }
  };

  const onFavoriteError = (
    error: unknown,
    variables: {
      setLoadingFavorite: React.Dispatch<React.SetStateAction<boolean>>;
    }
  ) => {
    void import('react-toastify').then(({ toast }) => {
      toast.error(
      typeof error === 'string'
        ? error
        : error instanceof Error
          ? error.message
          : 'Favorite request failed'
      );
    });
    variables.setLoadingFavorite(false);
  };

  const addFavoriteMutation = useMutation({
    mutationFn: addFavoriteDb,
    onSuccess: (response, variables) => {
      // RTK: .fulfilled(payload, requestId, arg) — arg = stesso shape del thunk
      dispatch(
        favoriteAdd.fulfilled(response, crypto.randomUUID(), {
          name: variables.showData.name,
          vote_average: variables.showData.vote_average ?? 0,
          poster_path: variables.showData.poster_path ?? '',
          showId: variables.favoriteId,
        })
      );
      variables.setLoadingFavorite(false);
    },
    onError: onFavoriteError,
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: removeFavoriteFromDb,
    onSuccess: (response, variables) => {
      // RTK: .fulfilled(payload, requestId, arg) — arg = stesso shape del thunk
      dispatch(
        favoriteRemove.fulfilled(response, crypto.randomUUID(), {
          showId: variables.showId,
        })
      );
      variables.setLoadingFavorite(false);
    },
    onError: onFavoriteError,
  });

  const addFavorite = async ({
    showData,
    favoriteId,
    setLoadingFavorite,
  }: IAddFavoriteProps) => {
    setLoadingFavorite(true);

    if (!showIdValidation(favoriteId)) {
      console.error(FAVORITE_VALIDATION_MESSAGES.favoriteShowIdInvalid);
      setLoadingFavorite(false);
      return;
    }

    if (!nameValidation(showData?.name)) {
      console.error(FAVORITE_VALIDATION_MESSAGES.favoriteNameInvalid);
      setLoadingFavorite(false);
      return;
    }

    if (
      showData?.vote_average &&
      !voteAverageValidation(showData?.vote_average)
    ) {
      console.error(FAVORITE_VALIDATION_MESSAGES.favoriteVoteAverageInvalid);
      setLoadingFavorite(false);
      return;
    }

    if (showData?.poster_path && !posterPathValidation(showData?.poster_path)) {
      console.error(FAVORITE_VALIDATION_MESSAGES.favoritePosterPathInvalid);
      setLoadingFavorite(false);
      return;
    }

    if (!maxFavoritesValidation(favorites)) {
      void import('react-toastify').then(({ toast }) => {
        toast.error(FAVORITE_VALIDATION_MESSAGES.maxFavoritesReached);
      });
      setLoadingFavorite(false);
      return;
    }

    addFavoriteMutation.mutate({ showData, favoriteId, setLoadingFavorite });
  };

  interface IRemoveFavoriteProps {
    favoriteId: string;
    setLoadingFavorite: React.Dispatch<React.SetStateAction<boolean>>;
  }

  const removeFavorite = ({
    favoriteId,
    setLoadingFavorite,
  }: IRemoveFavoriteProps) => {
    setLoadingFavorite(true);

    if (!showIdValidation(favoriteId)) {
      console.error(FAVORITE_VALIDATION_MESSAGES.favoriteShowIdInvalid);
      setLoadingFavorite(false);
      return;
    }

    removeFavoriteMutation.mutate({ showId: favoriteId, setLoadingFavorite });
  };

  return { addFavorite, removeFavorite };
}
