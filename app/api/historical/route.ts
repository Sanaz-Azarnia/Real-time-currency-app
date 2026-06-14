import { NextRequest , NextResponse } from "next/server";

function getStartDate(range : string) {

    const today = new Date();

    switch(range) {
        case "7D" :
            today.setDate(today.getDate() - 7);
            break;
        case "30D" :
            today.setDate(today.getDate() - 30);
            break;
        case "90D" :
            today.setDate(today.getDate() - 90);
            break;
        case "1Y" :
            today.setFullYear(today.getFullYear() - 1);
            break;
        
        default : 
            today.setDate(today.getDate() - 7);

    }

    return today.toISOString().split("T")[0];
    

}

export async function GET (request : NextRequest) {
    const {searchParams} = new URL(request.url);

    const range = searchParams.get("range") ?? "7D";

    const symbols = searchParams.get("symbols");
    
    const startDate = getStartDate(range);
    const endDate = new Date().toISOString().split("T")[0];

    try {

        const url = symbols 
        ? 
        `https://api.frankfurter.app/${startDate}..${endDate}?base=USD&symbols=${symbols}`
        : `https://api.frankfurter.app/${startDate}..${endDate}?base=USD`;

        const response = await fetch(url);

        const data = await response.json();
        
        console.log("DATA=" , data);
        console.log("RATES=" , data.rates);

        const chartData = Object.entries(data.rates).map(
            ([date , rates]) => (
                {
                    date ,
                    ...(rates as Record<string , number>)
                }
            ));

            return NextResponse.json(chartData);

    }
    catch {
        return NextResponse.json(
            {
                error : "Failed to fetch historical data",
            },
            {
                status : 500,
            }
        )
        
    }


}