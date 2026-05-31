// Shows the unread messages strip when messages need counselor attention.
interface MessagesBannerProps {
  count: number;
}

function MessagesBanner({ count }: MessagesBannerProps) {
  if (count === 0) {
    return null;
  }

  return <section className="messages-banner">UNREAD MESSAGES: {count}</section>;
}

export default MessagesBanner;
