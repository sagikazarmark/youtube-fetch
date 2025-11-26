import { type $Fetch, type FetchOptions, ofetch } from "ofetch";
import {
  type ListVideosRequest,
  type ListVideosResponse,
  ListVideosResponseSchema,
} from "./videos";

const baseUrl = "https://www.googleapis.com/youtube/v3";

export class Client {
  constructor(private client: $Fetch) {}

  public static fromApiKey(apiKey: string): Client {
    return Client.create({
      query: {
        key: apiKey,
      },
    });
  }

  public static fromOauth2Token(token: string): Client {
    return Client.create({
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  private static create(options: FetchOptions): Client {
    return new Client(
      ofetch.create({
        baseURL: baseUrl,
        ...options,
      }),
    );
  }

  // Videos
  async listVideos(request: ListVideosRequest): Promise<ListVideosResponse> {
    return this.client("/videos", {
      query: prepareQuery(request),
      async onResponse({ response }) {
        response._data = ListVideosResponseSchema.parse(response._data);
      },
    });
  }
}

// biome-ignore lint/suspicious/noExplicitAny: ofetch expects a Record<string, any>
function prepareQuery(params: object): Record<string, any> {
  return Object.entries(params).reduce(
    (acc, [key, value]) => {
      if (value !== undefined) {
        acc[key] = Array.isArray(value) ? value.join(",") : value;
      }

      return acc;
    },
    // biome-ignore lint/suspicious/noExplicitAny: ofetch expects a Record<string, any>
    {} as Record<string, any>,
  );
}
