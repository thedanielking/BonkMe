function Bonkified({username, imageUrl, setUsername, setImageUrl}) {
    const handleDownload = () => {
    // if (!imageUrl) return;
    // const link = document.createElement('a');
    // link.href = imageUrl;
    // link.download = `bonkified_${username}.png`;
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
  };

  const handleShare =()=>{}

  const handleReset = ()=>{
    setUsername("");
    setImageUrl(null);
  }




  return (
    <div className='cardcontainer shadow-lg p-6 w-4/5 space-y-2 rounded-xl md:px-10 md:w-[90%] lg:w-2/5 md:h-1/2 md:text-sm '>
        <h2 className='text-white text-md text-center font-bold'>@{username} bonkified</h2>

        <div className="relative">
          <img src="/bonkme.jpg" alt="bonkme"width={400} className="m-auto" />
          <img src={imageUrl || "./defaultperson.png"} alt={username} className="w-[270px] absolute bottom-0 right-10 md:right-22 md:w-[280px]" />
        </div>

        <div className='flex flex-col md:flex-row justify-center items-center gap-4 text-center md:gap-0 md:justify-around md:text-[10px] flex-wrap grow-0 shrink basis-1 text-white text-sm font-bold'>
          <button className="uppercase bg-[#FFA800] py-2 px-6 rounded-md" onClick={handleDownload}>download image</button>
          <button className="uppercase bg-black py-2 px-6 rounded-md" onClick={handleShare}>share on x</button>
          <button className="uppercase bg-[#07040048]/100 py-2 px-6 rounded-md " onClick={handleReset}>generate another</button>
        </div>

      </div>
  )
}

export default Bonkified


























{/* <div className="mt-8 text-center">
          {loading && (
            <div className="w-48 h-48 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-gray-500">Loading...</span>
            </div>
          )}
          {imageUrl && !loading && (
            <>
              <h2 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-4">
                Here’s your new image:
              </h2>
              <img
                src={imageUrl}
                alt={`Bonkified avatar for ${username}`}
                className="mx-auto w-48 h-48 object-cover rounded-full border-4 border-blue-500 dark:border-blue-400 shadow-md"
              />
              <button
                onClick={handleDownload}
                className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-md transition"
              >
                Download Image
              </button>
            </>
          )}
        </div> */}







