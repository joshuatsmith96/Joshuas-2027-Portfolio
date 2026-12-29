type ImgType = {
    src: string;
    alt: string;
}

export default function Img({src, alt}: ImgType) {
  return (
    <img src={src} alt={alt} />
  );
}
