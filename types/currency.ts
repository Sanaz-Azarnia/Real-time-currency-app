 export interface ExchangeData {
  amount : number;
  base : string;
  date : string;
  rates : {
    [key : string] : number;
  };
}

export interface ChartData {
  date : string;
  [key : string] : string | number;
}

export interface Data {
  rates : Record<string , number>;
  date : string;
}

export interface SearchProps {
  currencies : string[];
  value : string;
  onSelect : (currency : string) => void;
}

 
  
   