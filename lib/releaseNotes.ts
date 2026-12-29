const githubToken = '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'

export const releaseNotesHeaders = () => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${githubToken}`
})
