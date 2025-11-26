import { z } from "zod";

export const VideoPartSchema = z.enum([
  "contentDetails",
  "fileDetails",
  "id",
  "liveStreamingDetails",
  "localizations",
  "paidProductPlacementDetails",
  "player",
  "processingDetails",
  "recordingDetails",
  "snippet",
  "statistics",
  "status",
  "suggestions",
  "topicDetails",
]);

export const ThumbnailSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
});

export const ThumbnailsSchema = z.object({
  default: ThumbnailSchema.optional(),
  medium: ThumbnailSchema.optional(),
  high: ThumbnailSchema.optional(),
  standard: ThumbnailSchema.optional(),
  maxres: ThumbnailSchema.optional(),
});

export const VideoSnippetSchema = z.object({
  publishedAt: z.string(),
  channelId: z.string(),
  title: z.string(),
  description: z.string(),
  thumbnails: ThumbnailsSchema,
  channelTitle: z.string(),
  tags: z.array(z.string()).optional(),
  categoryId: z.string(),
  liveBroadcastContent: z.enum(["live", "none", "upcoming"]),
  defaultLanguage: z.string().optional(),
  localized: z
    .object({
      title: z.string(),
      description: z.string(),
    })
    .optional(),
  defaultAudioLanguage: z.string().optional(),
});

export const VideoContentDetailsSchema = z.object({
  duration: z.string(),
  dimension: z.string(),
  definition: z.enum(["hd", "sd"]),
  caption: z.enum(["false", "true"]),
  licensedContent: z.boolean(),
  regionRestriction: z
    .object({
      allowed: z.array(z.string()).optional(),
      blocked: z.array(z.string()).optional(),
    })
    .optional(),
  contentRating: z
    .record(z.string(), z.union([z.string(), z.array(z.string())]))
    .optional(),
  projection: z.enum(["360", "rectangular"]).optional(),
  hasCustomThumbnail: z.boolean().optional(),
});

export const VideoStatusSchema = z.object({
  uploadStatus: z.enum([
    "deleted",
    "failed",
    "processed",
    "rejected",
    "uploaded",
  ]),
  failureReason: z
    .enum([
      "codec",
      "conversion",
      "emptyFile",
      "invalidFile",
      "tooSmall",
      "uploadAborted",
    ])
    .optional(),
  rejectionReason: z
    .enum([
      "claim",
      "copyright",
      "duplicate",
      "inappropriate",
      "legal",
      "length",
      "termsOfUse",
      "trademark",
      "uploaderAccountClosed",
      "uploaderAccountSuspended",
    ])
    .optional(),
  privacyStatus: z.enum(["private", "public", "unlisted"]),
  publishAt: z.string().optional(),
  license: z.enum(["creativeCommon", "youtube"]),
  embeddable: z.boolean(),
  publicStatsViewable: z.boolean(),
  madeForKids: z.boolean().optional(),
  selfDeclaredMadeForKids: z.boolean().optional(),
  containsSyntheticMedia: z.boolean().optional(),
});

export const VideoStatisticsSchema = z.object({
  viewCount: z.string(),
  likeCount: z.string(),
  dislikeCount: z.string().optional(),
  favoriteCount: z.string(),
  commentCount: z.string(),
});

export const VideoPlayerSchema = z.object({
  embedHtml: z.string(),
  embedHeight: z.number().optional(),
  embedWidth: z.number().optional(),
});

export const VideoTopicDetailsSchema = z.object({
  topicIds: z.array(z.string()).optional(),
  relevantTopicIds: z.array(z.string()).optional(),
  topicCategories: z.array(z.string()).optional(),
});

export const VideoRecordingDetailsSchema = z.object({
  recordingDate: z.string().optional(),
});

const VideoStreamSchema = z.object({
  widthPixels: z.number(),
  heightPixels: z.number(),
  frameRateFps: z.number(),
  aspectRatio: z.number(),
  codec: z.string(),
  bitrateBps: z.number(),
  rotation: z.enum([
    "clockwise",
    "counterClockwise",
    "none",
    "other",
    "upsideDown",
  ]),
  vendor: z.string(),
});

const AudioStreamSchema = z.object({
  channelCount: z.number(),
  codec: z.string(),
  bitrateBps: z.number(),
  vendor: z.string(),
});

export const VideoFileDetailsSchema = z.object({
  fileName: z.string(),
  fileSize: z.number(),
  fileType: z.enum([
    "archive",
    "audio",
    "document",
    "image",
    "other",
    "project",
    "video",
  ]),
  container: z.string(),
  videoStreams: z.array(VideoStreamSchema).optional(),
  audioStreams: z.array(AudioStreamSchema).optional(),
  durationMs: z.number(),
  bitrateBps: z.number(),
  creationTime: z.string(),
});

export const VideoProcessingDetailsSchema = z.object({
  processingStatus: z.enum(["failed", "processing", "succeeded", "terminated"]),
  processingProgress: z
    .object({
      partsTotal: z.number(),
      partsProcessed: z.number(),
      timeLeftMs: z.number(),
    })
    .optional(),
  processingFailureReason: z
    .enum(["other", "streamingFailed", "transcodeFailed", "uploadFailed"])
    .optional(),
  fileDetailsAvailability: z.string(),
  processingIssuesAvailability: z.string(),
  tagSuggestionsAvailability: z.string(),
  editorSuggestionsAvailability: z.string(),
  thumbnailsAvailability: z.string(),
});

const TagSuggestionSchema = z.object({
  tag: z.string(),
  categoryRestricts: z.array(z.string()).optional(),
});

export const VideoSuggestionsSchema = z.object({
  processingErrors: z.array(z.string()).optional(),
  processingWarnings: z.array(z.string()).optional(),
  processingHints: z.array(z.string()).optional(),
  tagSuggestions: z.array(TagSuggestionSchema).optional(),
  editorSuggestions: z.array(z.string()).optional(),
});

export const VideoLiveStreamingDetailsSchema = z.object({
  actualStartTime: z.string().optional(),
  actualEndTime: z.string().optional(),
  scheduledStartTime: z.string().optional(),
  scheduledEndTime: z.string().optional(),
  concurrentViewers: z.number().optional(),
  activeLiveChatId: z.string().optional(),
});

const LocalizationSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const VideoLocalizationsSchema = z.record(
  z.string(),
  LocalizationSchema,
);

export const VideoPaidProductPlacementDetailsSchema = z.object({
  hasPaidProductPlacement: z.boolean(),
});

export const BaseVideoSchema = z.object({
  kind: z.literal("youtube#video"),
  etag: z.string(),
});

export const FullVideoSchema = BaseVideoSchema.extend({
  id: z.string().optional(),
  snippet: VideoSnippetSchema.optional(),
  contentDetails: VideoContentDetailsSchema.optional(),
  status: VideoStatusSchema.optional(),
  statistics: VideoStatisticsSchema.optional(),
  player: VideoPlayerSchema.optional(),
  topicDetails: VideoTopicDetailsSchema.optional(),
  recordingDetails: VideoRecordingDetailsSchema.optional(),
  fileDetails: VideoFileDetailsSchema.optional(),
  processingDetails: VideoProcessingDetailsSchema.optional(),
  suggestions: VideoSuggestionsSchema.optional(),
  liveStreamingDetails: VideoLiveStreamingDetailsSchema.optional(),
  localizations: VideoLocalizationsSchema.optional(),
  paidProductPlacementDetails:
    VideoPaidProductPlacementDetailsSchema.optional(),
});

export const PageInfoSchema = z.object({
  totalResults: z.number(),
  resultsPerPage: z.number(),
});

export const ListVideosRequestSchema = z
  .object({
    part: z.array(VideoPartSchema),
    chart: z.literal("mostPopular").optional(),
    id: z.union([z.string(), z.array(z.string())]).optional(),
    myRating: z.enum(["like", "dislike"]).optional(),
    hl: z.string().optional(),
    maxHeight: z.number().optional(),
    maxResults: z.number().optional(),
    maxWidth: z.number().optional(),
    onBehalfOfContentOwner: z.string().optional(),
    pageToken: z.string().optional(),
    regionCode: z.string().optional(),
    videoCategoryId: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const fields = [data.chart, data.id, data.myRating];
    const definedCount = fields.filter((f) => f !== undefined).length;

    if (definedCount === 0) {
      ctx.addIssue({
        code: "custom",
        message: "At least one of chart, id, or myRating is required",
      });
    } else if (definedCount > 1) {
      ctx.addIssue({
        code: "custom",
        message: "Only one of chart, id, or myRating can be provided",
      });
    }
  });

export const ListVideosResponseSchema = z.object({
  kind: z.literal("youtube#videoListResponse"),
  etag: z.string(),
  nextPageToken: z.string().optional(),
  prevPageToken: z.string().optional(),
  pageInfo: PageInfoSchema,
  items: z.array(FullVideoSchema),
});

export type ListVideosRequest = z.infer<typeof ListVideosRequestSchema>;
export type ListVideosResponse = z.infer<typeof ListVideosResponseSchema>;
