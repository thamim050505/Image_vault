import React from "react";



const Filter = ({ setQuery,query }) => {
  const filters = [
    "All",
    "Nature",
    "Food",
    "Travel",
    "Film",
    "Street photography",
    "People",
    "Animal",
    "Sports",
    'Technology',
    "Night",
    "Cityscape"
  ];
  const handleFilter = (item) => {
    setQuery("")
    setQuery(item)
}

  return (
    <>
      <div className="filter">
        
        
        {filters.map((items) => {
          return (
            <p onClick={() => handleFilter(items)}
              style={query==items?{backgroundColor:'black',color:'white'}:null}
            >{items}</p>
          )
        })}
      </div>
    </>
  );
};

export default Filter;