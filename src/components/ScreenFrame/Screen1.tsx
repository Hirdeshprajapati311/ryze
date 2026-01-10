import { useState, useEffect } from 'react';
import { FaSync } from 'react-icons/fa';

type DataType = {
  searchTerm: string;
  conv: string;
  cpa: string;
  action: boolean;
  status?: 'pending' | 'syncing' | 'negative' | 'keyword';
}

const initialData: DataType[] = [
  {
    searchTerm: "audi q7 vs bmw x5",
    conv: "0",
    cpa: "28",
    action: false
  },
  {
    searchTerm: "mercedes gle 2024 review",
    conv: "7",
    cpa: "32",
    action: true
  },
  {
    searchTerm: "tesla model y range",
    conv: "1",
    cpa: "25",
    action: false
  },
  {
    searchTerm: "porsche cayenne hybrid",
    conv: "0",
    cpa: "45",
    action: true
  },
  {
    searchTerm: "range rover sport reliability",
    conv: "9",
    cpa: "38",
    action: false
  },
  {
    searchTerm: "lexus rx 350 vs acura mdx",
    conv: "21",
    cpa: "29",
    action: true
  },
  {
    searchTerm: "ford mustang mach e",
    conv: "0",
    cpa: "31",
    action: false
  },
  {
    searchTerm: "toyota rav4 hybrid mpg",
    conv: "2",
    cpa: "22",
    action: true
  },
  {
    searchTerm: "honda cr-v safety features",
    conv: "0",
    cpa: "27",
    action: false
  },
  {
    searchTerm: "volvo xc90 recharge",
    conv: "14",
    cpa: "41",
    action: true
  }
].map(item => ({ ...item, status: 'pending' as const }));

const Screen1 = () => {
  const [data, setData] = useState<DataType[]>(initialData);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-start processing when component mounts
  useEffect(() => {
    // Start processing immediately
    const processNext = (index: number) => {
      if (index >= data.length) {
        // Reset and start over
        setData(initialData);
        setCurrentIndex(0);
        setTimeout(() => processNext(0), 500);
        return;
      }

      // Set to syncing state
      setData(prev => prev.map((item, i) =>
        i === index ? { ...item, status: 'syncing' } : item
      ));

      // Wait 1 second, then show result
      setTimeout(() => {
        const currentItem = data[index];
        const convValue = parseInt(currentItem.conv);

        // Determine result based on conv value
        const isNegative = convValue < 5; // Negative if conv < 5

        setData(prev => prev.map((item, i) => {
          if (i === index) {
            return {
              ...item,
              status: isNegative ? 'negative' : 'keyword',
              // Keep original conv and cpa values
            };
          }
          return item;
        }));

        // Wait 1 second, then move to next item
        setTimeout(() => {
          setCurrentIndex(index + 1);
          processNext(index + 1);
        }, 1000);
      }, 1000);
    };

    // Start the process
    processNext(0);
  }, []);

  const getButtonStyles = (status: DataType['status']) => {
    switch (status) {
      case 'syncing':
        return 'bg-blue-100 text-blue-800';
      case 'negative':
        return 'bg-red-200 text-red-800';
      case 'keyword':
        return 'bg-green-200 text-green-800';
      default:
        return 'bg-gray-200 text-gray-600';
    }
  };

  const getButtonText = (status: DataType['status']) => {
    switch (status) {
      case 'syncing':
        return (
          <div className='flex flex-row items-center justify-center gap-[clamp(2px,0.6vw,6px)]'>
            <FaSync className='h-[clamp(5px,0.4vw,7px)] w-[clamp(5px,0.4vw,7px)] animate-spin' />
            <span className='text-[clamp(5px,0.7vw,8px)]'>Scanning</span>
          </div>
        );
      case 'negative':
        return 'NEGATIVE';
      case 'keyword':
        return 'KEYWORD';
      default:
        return 'Pending';
    }
  };

  const getTextColor = (status: DataType['status']) => {
    switch (status) {
      case 'negative':
        return 'text-red-600';
      case 'keyword':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="w-full flex-col flex h-full px-[clamp(6px,1vw,12px)]">
      {/* Content List */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {data.map((item, index) => (
          <div
            key={index}
            className={`
              justify-center 
              w-full 
              text-[clamp(5px,0.7vw,8px)]
              items-center 
              font-falling-sky 
              flex 
              flex-row 
              px-[clamp(6px,1vw,12px)]
              min-h-[clamp(32px,5vw,44px)]
              py-[clamp(4px,0.8vw,10px)]
              transition-colors duration-300
              border-b border-gray-100
              ${currentIndex === index && item.status === 'syncing' ? 'bg-blue-50' : ''}
            `}
          >
            <span className="w-1/3 text-[clamp(5px,0.7vw,8px)] line-clamp-1 truncate text-gray-600">
              {item.searchTerm}
            </span>
            <div className="pl-6 flex flex-row gap-[clamp(6px,1.5vw,20px)] w-1/2 justify-center">
              <span className={`font-medium ${getTextColor(item.status)}`}>
                {item.conv}
              </span>
              <span className={`font-medium ${getTextColor(item.status)}`}>
                ${item.cpa}
              </span>
            </div>
            <span>
              <button
                className={`
                  min-w-[clamp(40px,8vw,60px)]
                  min-h-[clamp(20px,3vw,28px)]
                  inline-flex items-center justify-center
                  py-[clamp(1px,0.3vw,3px)]
                  px-[clamp(4px,0.8vw,10px)]
                  text-[clamp(5px,0.7vw,9px)]
                  rounded-[clamp(10px,2vw,16px)]
                  transition-colors duration-300
                  ${getButtonStyles(item.status)}
                `}
              >
                {getButtonText(item.status)}
              </button>
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className={`
          justify-between
          w-full
          flex
          flex-row
          items-center
          font-falling-sky
          text-[clamp(5px,0.7vw,9px)]
          px-[clamp(8px,1.5vw,16px)]
          min-h-[clamp(28px,4vw,36px)]
        `}
      >
        <span>Search Term</span>
        <div className="flex flex-row gap-[clamp(8px,2vw,20px)]">
          <span>Conv</span>
          <span>CPA</span>
        </div>
        <span>Action</span>
      </div>
    </div>
  );
};

export default Screen1;