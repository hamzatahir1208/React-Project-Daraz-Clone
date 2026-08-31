//fetch slides from database
const slides = Object.values(
  import.meta.glob(
    "../assets/images/slider/*.{jpg,jpeg,png,webp}",
    {
      eager: true,
      import: "default"
    }
  )
);

export const getSlidesData = async () => {
  return slides;
};