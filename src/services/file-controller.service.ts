import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BaseReadResponseString } from '@/types/models';

/** readPresigned */
export function useReadPresignedUsingGET(params: { fileName: string }) {
  return useQuery({
    queryKey: ['file-controller', 'readPresignedUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseString>(`/dev/private/file/read/presigned`, { params: { fileName: params.fileName } });
      return data;
    },
  });
}
