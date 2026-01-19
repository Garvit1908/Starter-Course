function Spinner() {
  return (
    <div className="loader relative w-20 h-[50px]">
      <span className="loader-text absolute top-0 text-[#C8B6FF] text-[0.8rem]">
        loading
      </span>
      <span className="load absolute bottom-0 block h-4 w-4 bg-[#9A79FF] rounded-full"></span>
    </div>
  );
}

export default Spinner;
  