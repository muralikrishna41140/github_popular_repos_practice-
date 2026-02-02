import Githubpopular from "./Components/GithubPopular";
import DataComponent from "./Components/DataComponent";
import { useEffect, useState } from "react";
const languageFiltersData = [
  { id: "ALL", language: "All" },
  { id: "JAVASCRIPT", language: "Javascript" },
  { id: "RUBY", language: "Ruby" },
  { id: "JAVA", language: "Java" },
  { id: "CSS", language: "CSS" },
];

const App = () => {
  const [state, setState] = useState(languageFiltersData[0].id);
  const [value, setvalue] = useState([]);

  useEffect(() => {
    fetchedData();
  }, [state]);

  const fetchedData = async () => {
    const data = await fetch(
      `https://apis.ccbp.in/popular-repos?language=${state}`,
    );
    const response = await data.json();
    setvalue(response);
  };

  const passingMethod = (id) => {
    setState(id);
  };
  return (
    <div>
      <>
        {languageFiltersData.map((each) => (
          <Githubpopular
            popular={each}
            passingMethod={passingMethod}
            key={each.id}
          />
        ))}
      </>
      <>
        {value?.popular_repos?.map((each) => (
          <DataComponent pdata={each} key={each.id} />
        ))}
      </>
    </div>
  );
};

export default App;
