export default function BonkMeGenerator({loading, setLoading, setImageUrl, username, setUsername}) {
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username) {
        return;
    };
    
    setLoading(true);
    setImageUrl(null); // Clear previous image


    try{
        const response = await imgGenerate(); // generate with api
        
        if(!response.ok) throw new Error("couldnt generate image");

        const Img = await response(); // getting the generated image detials
        setLoading(true);
        setImageUrl(Img); // update the state. 
      }catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
   };
  





  return (
      <div className='cardcontainer shadow-lg p-6 w-4/5 space-y-2 rounded-xl md:px-10 md:w-[90%] lg:w-2/5 md:h-1/2 md:text-sm'>
        <h2 className='text-white text-md text-center font-bold'>Bonkify your x profile picture! just enter a x username and watch the magic happen.</h2>

        <form className='space-y-3 mt-10 mb-10 md:flex md:flex-col md:items-center'  onSubmit={handleSubmit}>
          <label htmlFor='username' className='text-white text-sm w-4/5 '>x username</label>
          <div className='bg-blue-950 rounded-md p-2 flex gap-1 mt-3 md:mt-0 md:w-4/5 md:p-4'>
            <input type='text' className='uppercase text-neutral-400 font-bold outline-0 w-full disabled:cursor-not-allowed disabled:opacity-50' disabled={loading} placeholder='@ username' value={username}
              onChange={(e) => setUsername(e.target.value)} />
          </div>
          <button type='submit' className={`uppercase bg-[#FFA800] text-white w-full p-2 rounded-md font-bold hover:brightness-100 md:w-4/5 md:p-4
          cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`} disabled={loading}>{loading ? "Generating...": "Generate bonk image"}</button>
        </form>

        {!loading && <div className='bg-[#07040048]/100 shadow-lg text-white space-y-4 p-4 rounded-xl text-sm md:flex md:flex-col items-center'>
          <h2 className='text-center font-bold'>how it works</h2>

          <div className='flex flex-col md:flex-row justify-center items-center gap-4 text-center md:gap-0 md:justify-around md:text-[10px] flex-wrap grow-0 shrink basis-1 md:items-start font-bold'>
            <div className='flex items-center flex-col flex-wrap grow-1 shrink basis-0'>
              <div className='bg-[#FF2E2E] p-4 w-3 h-3 rounded-full flex items-center justify-center  '>
                <span>1</span>
              </div>
              <p>enter a x username</p>
            </div>
            <div className='flex items-center flex-col flex-wrap grow-1 shrink basis-0'>
              <div className='bg-[#FF2E2E] p-4 w-3 h-3 rounded-full flex items-center justify-center  '>
                <span>2</span>
              </div>
              <p>we do some magic</p>
            </div>
            <div className='flex items-center flex-col flex-wrap grow-1 shrink basis-0'>
              <div className='bg-[#FF2E2E] p-4 w-3 h-3 rounded-full flex items-center justify-center  '>
                <span>3</span>
              </div>
              <p>get your new bonk profile picture!</p>
            </div>
          </div>

        </div>}

      </div>
      
  );
}









