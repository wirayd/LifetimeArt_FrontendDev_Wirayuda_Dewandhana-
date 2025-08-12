  import logo from '../image/card1.svg';
  import arrow_right from '../image/arrow-top-right.svg';
  import '../index.css';
  import '../tailwind-output.css';



function NavBar() {
    return (
    <div class="flex flex-col items-center bg-white border border-gray-200 rounded-xs shadow-sm md:flex-row md:max-w-screen dark:border-gray-700 dark:bg-black">
        <div class="flex flex-col justify-between p-4 leading-normal md:w-[55%]">
            <div class="w-[140px] p-[4px] mb-[16px] flex items-center rounded-xl bg-[#28282C] dark:bg-[#28282C]">
                     <div class="rounded-xl h-4 w-4 bg-gray-400 dark:bg-gray-400 items-center justify-center pt-[4px] pl-[4px]">
                        <div class="rounded-xl h-2 w-2 bg-white dark:bg-white">
                        </div>
                    </div>
                    <div class="flex-1 min-w-0 ms-4">
                        <p class="text-sm font-medium text-gray-900 truncate dark:text-white">
                            Available for Work
                        </p>
                    </div>
            </div>
            <p class="mb-2  sm:text-[38px] text-xl font-semibold dark:text-white leading-10">Your trusted partner for quality home improvement</p>
            <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
            <div class="w-[140px] p-[4px] mb-[16px] flex items-center rounded-xl bg-[#28282C] dark:bg-[#28282C]">
                  
                    <div class="flex-1 w-fit ms-4">
                        <p class="text-sm font-medium text-gray-900 truncate dark:text-white">
                            Work with us
                        </p>
                    </div>
                    <div class="rounded-xl h-4 w-4 bg-white dark:bg-white items-center justify-center pt-[4px] pl-[4px] cursor-pointer hover:bg-gray-500">
                        <img class="object-cover w-[6px] h-[6px] rounded-xs md:rounded-xs ml-[1px] mt-[1px] cursor-pointer" src={arrow_right} alt="" />
                    </div>
            </div>
        </div>
        <img class="object-cover w-full rounded-xs h-full md:h-auto md:w-[40%] md:rounded-xs" src={logo} alt="" />
    </div>
     
      );
  }
  
  export default NavBar;