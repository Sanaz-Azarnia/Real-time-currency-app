"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import SearchCurrency from "./SearchCurrency";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend

} from "recharts";

import { ChartData } from "@/types/currency";

const RANGE_OPTIONS = ["7D", "30D", "90D", "1Y"] as const;

type RangeType = (typeof RANGE_OPTIONS)[number];


export default function CurrencyChart() {

    const [currencies, setCurrencies] = useState<string[]>([]);
    const [selectedCurrency, setSelectedCurrency] = useState("");
    const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>(["EUR"]);
    const [range, setRange] = useState<RangeType>("30D");
    const [chartData, setChartData] = useState<ChartData[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCurrencies = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/latest");
                const data = await response.json();

                const currencyList = Object.keys(data.rates);

                setCurrencies(currencyList);

            }
            catch {
                setError("Failed to load currencies.");
            }
        }

        fetchCurrencies();
    }, []);

    useEffect(() => {
        const fetchChartData = async () => {

            try {
                setLoading(true);

                const symbols = selectedCurrencies.join(",");

                const response =
                    await fetch(`http://localhost:3000/api/historical?range=${range}&symbols=${symbols}`);

                const data = await response.json();

                setChartData(data);

            }
            catch {
                setError("Failed to load chart data");

            }
            finally {
                setLoading(false);
            }

        }

        fetchChartData();
    }, [range, selectedCurrencies]);

    const handleAddCurrency = () => {
        if (selectedCurrencies.includes(selectedCurrency)) {
            return;
        }

        setSelectedCurrencies((prev) => [...prev, selectedCurrency]);
    }

    const handleRemoveCurrency = (currency: string) => {
        setSelectedCurrencies((prev) =>
            prev.filter((item) => item !== currency));

    }

    return (
        <div className="w-full max-w-7xl mx-auto mt-10 flex flex-col gap-6 lg:flex-row">
            <div className="rounded-xl border border-[#0A1F44] p-5 ">
                <h2 className="mb-4 text-lg text-[#0A1F44] font-semibold">Compare Currencies</h2>
                 
                <SearchCurrency currencies={currencies} 
                            value={selectedCurrency} 
                            onSelect={setSelectedCurrency}  />

                
                 
                <button onClick={handleAddCurrency}
                    className="mt-3 w-full p-2 rounded-md border border-[#0A1F44] bg-[#0A1F44] text-white">
                    Add Currency
                </button>

                <div className="mt-5 space-y-2">
                    {
                        selectedCurrencies.map((currency) => (
                            <div key={currency}
                                className="flex items-center justify-between 
                                rounded border border-[#0A1F44] p-2">

                                <span>{currency}</span>

                                <button onClick={() => handleRemoveCurrency(currency)}>
                                    <FontAwesomeIcon icon={faXmark} />

                                </button>

                            </div>
                        ))
                    }

                </div>


            </div>

            <div className="min-h-[500px] flex-1 rounded-xl border border-[#0A1F44] p-5">

            <div className="my-6 grid grid-cols-4 gap-2">
                                {
                                    RANGE_OPTIONS.map((item) =>
                                    (
                                        <button key={item} onClick={() => setRange(item)}
                                            className=
                                            {`rounded border border-[#0A1F44] text-[#0A1F44]
                                                cursor-pointer p-2 ${range === item ? "bg-[#0A1F44] text-white" : ""
                                                }`}>
                                            {item}

                                        </button>
                                    ))
                                }

                            </div>

                {
                    loading ? (
                            <p>Loading...</p>
                    ) :
                        error ? (<p>{error}</p>) :
                        ( <ResponsiveContainer
                                        width="100%" height={450}>
                                        <LineChart data={chartData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            {
                                                selectedCurrencies.map((currency) => (
                                                    <Line
                                                        key={currency}
                                                        dataKey={currency}
                                                        type="monotone"
                                                        strokeWidth={2}
                                                    />
                                                ))
                                            }

                                        </LineChart>

                                    </ResponsiveContainer>)
                }

            </div>

        </div>
    )

}