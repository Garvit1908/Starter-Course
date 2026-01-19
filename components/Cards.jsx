import Card from "./card";

function Cards({ courses, category }) {

  function getCourses() {

    // course data still loading → return empty array
    if (!courses || Object.keys(courses).length === 0) {
      return [];
    }

    if (category === "All") {
      let allCourses = [];

      Object.values(courses).forEach((array) => {
        array?.forEach((courseData) => {
          allCourses.push(courseData);
        });
      });

      return allCourses;
    } 
    else {
      // category not found → return empty array
      return courses[category] || [];
    }
  }

  return (
  <div className="w-full flex justify-center">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {
        getCourses().map((course) => (
          <Card key={course.id} course={course} />
        ))
      }
    </div>
  </div>
);

}

export default Cards;
