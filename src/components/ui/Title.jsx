const Title = ({ text, accent }) => {
  return (
    <div data-page-reveal className="w-full md:mt-5 lg:mt-15">
      <h1
        className="section-title-rule text-center text-2xl lg:text-5xl"
        style={{ "--section-title-accent": accent }}
      >
        {text}
      </h1>
    </div>
  );
};

export default Title;
