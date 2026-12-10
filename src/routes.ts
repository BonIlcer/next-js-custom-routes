export const postUrl = (postId: number) => `/post-${postId}`
export const commentsUrl = (postId: number) => `${postUrl(postId)}-comments`
