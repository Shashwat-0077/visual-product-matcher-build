import { useQuery } from '@tanstack/react-query';

import { IMAGE_SEARCH, ALL } from '@/constants';
import { client } from '@/lib/rpc';

type QueryProps = {
    enabled?: boolean;
} & (
    | {
          mode: typeof ALL;
      }
    | {
          mode: typeof IMAGE_SEARCH;
          photo: File | null;
          minSimilarityScore: number;
      }
);

export const useProductQuery = (props: QueryProps) => {
    return useQuery({
        queryKey: [
            'products',
            {
                mode: props.mode,
                photoName: props.mode === IMAGE_SEARCH ? props.photo?.name : undefined,
                photoSize: props.mode === IMAGE_SEARCH ? props.photo?.size : undefined,
                photoLastModified: props.mode === IMAGE_SEARCH ? props.photo?.lastModified : undefined,
                minSimilarityScore: props.mode === IMAGE_SEARCH ? props.minSimilarityScore : undefined,
            },
        ],
        queryFn: async () => {
            if (props.mode === ALL) {
                const response = await client.api.v1['products']['all'].$get();

                if (!response.ok) {
                    const error = await response.json();
                    if (error) {
                        throw new Error(`${error}`);
                    } else {
                        throw new Error('Failed to fetch products');
                    }
                }

                return await response.json();
            } else if (props.mode === IMAGE_SEARCH) {
                if (!props.photo) {
                    throw new Error('Photo is required for image search');
                }

                console.log(props);

                const response = await client.api.v1['products']['by-image'].$post({
                    form: {
                        photo: props.photo,
                        min_similarity_score: props.minSimilarityScore.toString(),
                    },
                });

                if (!response.ok) {
                    const error = await response.json();
                    if (error) {
                        throw new Error(`${error}`);
                    } else {
                        throw new Error('Failed to fetch products');
                    }
                }

                return await response.json();
            }
        },
        enabled: props.enabled,
    });
};
