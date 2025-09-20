import "./styles/HeadingContent.scss";

interface HeadingContentProps {
  heading: string;
  paragraph: string;
}

// Reusable heading + paragraph component
export function HeadingContent({ heading, paragraph }: HeadingContentProps) {
  return (
    <div className="heading-content">
      <h1>{heading}</h1>
      <p>{paragraph}</p>
    </div>
  );
}
