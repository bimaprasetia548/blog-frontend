export const limitedContent = (content: string) => {
     const plainText = content.replace(/<[^>]+>/g, '')
     const limitedText = plainText.slice(0, 100) + (plainText.length > 100 ? '...' : '')
    return `<p>${limitedText}</p>`
  }