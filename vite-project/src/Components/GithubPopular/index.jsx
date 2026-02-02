const Githubpopular = (props) => {
  const { popular,passingMethod } = props;
  const { id, language } = popular;

  const clickItem = () => (
    passingMethod(id)
  )
  return (
    <div>
      <button type="button" onClick={clickItem}>
        {language}
      </button>
    </div>
  );
};

export default Githubpopular;
