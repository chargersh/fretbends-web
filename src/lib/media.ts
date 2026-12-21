export const play = async (media: HTMLMediaElement, onFailure?: () => void) => {
  try {
    await media.play();
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }

    if (onFailure) {
      onFailure();
    } else {
      media.pause();
    }
  }
};
