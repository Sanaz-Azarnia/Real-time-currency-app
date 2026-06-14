import { NextResponse } from "next/server";

export async function GET() {

  try {

    const response = await 
    fetch("https://api.frankfurter.app/latest?base=USD");

    const data = await response.json();
    

    return NextResponse.json(data);

  }
  catch {

    return NextResponse.json(
      {error : "Failed to fetch latest rates"},
      {status : 500}
    )

  }


}