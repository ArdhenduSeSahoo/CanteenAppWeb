import type { AxiosError, AxiosResponse } from "axios";

export function isAxiosResponse(
  resp: AxiosResponse | AxiosError
): resp is AxiosResponse {
  return (resp as AxiosResponse).data !== undefined;
}

export function isAxiosError(
  resp: AxiosResponse | AxiosError
): resp is AxiosError {
  return (resp as AxiosError).message !== undefined;
}
