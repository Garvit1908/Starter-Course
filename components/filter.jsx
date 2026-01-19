import toast from "react-hot-toast";

function Filter({ filterdata, setCategory }) {

    function HandleClick(title) {
        setCategory(title);
        //toast.success(`Selected: ${title}`);
    }

    return ( 
        <div className="w-full flex flex-wrap justify-center gap-4 py-6">
            {
                filterdata.map((prop, index) => (
                    <button
                        key={index} 
                        onClick={() => HandleClick(prop.title)}
                        className="bg-gray-700 text-white cursor-pointer px-4 py-2 rounded-md font-semibold hover:bg-gray-600 transition"
                    >
                        {prop.title}
                    </button>
                ))
            }
        </div>
    );
}


export default Filter;
