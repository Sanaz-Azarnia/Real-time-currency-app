import Header from "@/components/Header";
import CurrencyChart from "@/components/CurrencyChart";
import CurrencyConverter from "@/components/CurrencyConverter";
import CurrencyList from "@/components/CurrencyList";

 

export default function Home() {
 
      return(
          <div>
            <Header />
            <div id="card">
            <CurrencyList />
            </div>
            <div id="converter">
            <CurrencyConverter />
            </div>
            <div id="chart">
              <CurrencyChart />
            </div>           
          </div>
      )
  
}
