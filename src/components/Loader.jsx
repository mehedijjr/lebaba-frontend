const bars = [
  { color: "#4c86f9", delay: "0s" },
  { color: "#49a84c", delay: "-0.8s" },
  { color: "#f6bb02", delay: "-0.7s" },
  { color: "#f6bb02", delay: "-0.6s" },
  { color: "#2196f3", delay: "-0.5s" },
];

const Loader = () => {
  return (
    <div className="flex justify-center items-center w-[100px] h-[100px] gap-[6px]">
      {bars.map((bar, index) => (
        <span
          key={index}
          style={{
            backgroundColor: bar.color,
            animationDelay: bar.delay,
          }}
          className="w-[4px] h-[50px] animate-[barScale_0.9s_ease-in-out_infinite]"
        />
      ))}
    </div>
  );
};

export default Loader;