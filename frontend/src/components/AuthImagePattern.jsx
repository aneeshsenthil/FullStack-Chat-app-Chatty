const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-8 lg:p-12 w-full">
      <div className="max-w-md text-center">
        {/* Grid pattern */}
        <div className="grid grid-cols-3 gap-3 lg:gap-4 mb-6 lg:mb-8 mx-auto w-48 lg:w-64">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl lg:rounded-2xl ${
                i % 2 === 0 
                  ? "bg-primary/30 border-2 border-primary/20" 
                  : "bg-secondary/30 border-2 border-secondary/20"
              } ${i % 2 === 0 ? "animate-pulse" : ""}`}
            />
          ))}
        </div>

        {/* Text */}
        <h2 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4 text-base-content">{title}</h2>
        <p className="text-sm lg:text-base text-base-content/70">{subtitle}</p>
      </div>
    </div>
  );
};

export default AuthImagePattern;