"use client";
import { useEffect, useState } from "react";
import { ExchangeData } from "@/types/currency";
import SearchCurrency from "./SearchCurrency";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRepeat} from "@fortawesome/free-solid-svg-icons";

export default function CurrencyConverter() {
  const [data, setData] = useState<ExchangeData | null>(null);
  const [amount, setAmount] = useState<string>("1");
  const [fromCurrency, setFromCurrency] = useState("");
  const [toCurrency, setToCurrency] = useState("");
  const [result, setResult] = useState<number>(0);
  const [isClicked , setIsClicked] = useState<boolean>(false);




  useEffect(() => {
    async function fetchRates() {

      try {
        const response = await fetch("http://localhost:3000/api/latest",
          { cache: "no-store" });

        const ratesData = await response.json();

        setData(ratesData);

      }
      catch (error) {
        console.error("Error fetching rates", error);
      }



    }

    fetchRates();
  }, []);

  useEffect(() => {
    if (!data) return;

    const fromRate =
      fromCurrency === "USD" ? 1 : Number(data.rates[fromCurrency]);
    const toRate =
      toCurrency === "USD" ? 1 : Number(data.rates[toCurrency]);

    const converted = (Number(amount) / fromRate) * toRate;

    setResult(converted);

  }, [amount, fromCurrency, toCurrency, data]);

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  }

  const currencies = data ? [...Object.keys(data.rates)] : [];

  return (

    <div className="w-full h-full mt-16 max-w-7xl mx-auto bg-[#0A1F44] rounded-xl p-6 
    flex flex-col items-center text-[#0A1F44] gap-6 ">
      <h2 className="w-full text-white text-2xl text-center">Currency Converter</h2>
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-3">
      <input type="number" value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full lg:w-52 h-12 border border-[#0A1F44] 
          bg-white rounded-md cursor-pointer" />

        
           <SearchCurrency currencies={currencies} 
           value={fromCurrency} onSelect={setFromCurrency} />

          <button type="button" onClick={handleSwap}
            className="w-full lg:w-[45px] h-12 rounded-xl cursor-pointer">
            <FontAwesomeIcon icon={faRepeat}
            className="text-white text-4xl rotate-90 lg:rotate-0"/>
          </button>

          <SearchCurrency currencies={currencies} 
           value={toCurrency} onSelect={setToCurrency} />

           <button
           onClick={() => setIsClicked(true)}
           className="w-full lg:w-52 h-12 border border-[#0A1F44] bg-white 
           rounded-md cursor-pointer">
             Calculate Result
           </button>
        {
          isClicked && (
            <div className="w-full lg:w-52 h-12 flex justify-center items-center
            border border-[#0A1F44] bg-white rounded-md">
              <p>
                {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
              </p>
              
    
          </div>

          )
        }

      </div>
        
       

      </div>

  )

}