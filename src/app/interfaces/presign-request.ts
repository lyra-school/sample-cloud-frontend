export interface PresignUploadRequest {
    // the user ID is now in the cognito token
    filename: string
}

export interface PresignDownloadRequest {
    contributionId: string
}