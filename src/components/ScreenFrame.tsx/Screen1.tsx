type DataType = {
  searchTerm: string;
  conv: string;
  cpa: string;
  action: boolean;
}

const data: DataType[] = [
  {
    searchTerm: "audi q7 vs bmw x5",
    conv: "15",
    cpa: "28",
    action: false
  },
  {
    searchTerm: "mercedes gle 2024 review",
    conv: "22",
    cpa: "32",
    action: true
  },
  {
    searchTerm: "tesla model y range",
    conv: "18",
    cpa: "25",
    action: false
  },
  {
    searchTerm: "porsche cayenne hybrid",
    conv: "12",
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
    conv: "16",
    cpa: "31",
    action: false
  },
  {
    searchTerm: "toyota rav4 hybrid mpg",
    conv: "25",
    cpa: "22",
    action: true
  },
  {
    searchTerm: "honda cr-v safety features",
    conv: "19",
    cpa: "27",
    action: false
  },
  {
    searchTerm: "volvo xc90 recharge",
    conv: "14",
    cpa: "41",
    action: true
  }
];

const Screen1 = () => {
  return (
    <div className="w-full flex h-full px-4">


      <div className="justify-end self-end">footer</div>
      
    </div>
  );
}

export default Screen1;
