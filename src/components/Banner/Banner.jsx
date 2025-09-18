import bannerImg from "../../assets/Banner-min.jpg";
const Banner = () => {
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage: `url(${bannerImg})`,
        }}
      >
        <div className="flex justify-between">
          <div className="w-2/4 text-white">
            <h1 className="mb-5 text-4xl font-bold ">Bid on Unique Items from Around the World </h1>
            <p className="mb-5">
                Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
            </p>
            <button className="btn bg-white text-black rounded-3xl">Explore Auctions</button>
          </div>
          <div className="w-2/4"></div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
