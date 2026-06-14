"use client"
import { faAngleDown} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState , useRef , useEffect } from "react"
import { SearchProps } from "@/types/currency";

export default function SearchCurrency({currencies , value , onSelect} : SearchProps) {

    const [searchTerm, setSearchTerm] = useState<string>("");
    const [isOpen , setIsOpen] = useState<boolean>(false);
    
    const containerRef = useRef<HTMLDivElement>(null);
     
        const visibleCurrencies = 
        searchTerm.length === 0 ? currencies :
        currencies.filter((item)=> 
            item.toLowerCase().includes(searchTerm.toLocaleLowerCase()));
        
        useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
              if (
                containerRef.current &&
                !containerRef.current.contains(
                  event.target as Node
                )
              ) {
                setIsOpen(false);
                setSearchTerm("");
              }
            };
          
            document.addEventListener(
              "mousedown",
              handleClickOutside
            );
          
            return () => {
              document.removeEventListener(
                "mousedown",
                handleClickOutside
              );
            };
          }, []);
    


    return (
        <div className="cursor-pointer relative w-full lg:w-52" ref={containerRef}>
            <input type="search" value={isOpen ? searchTerm : value}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={() => {setIsOpen((prev) => !prev); setSearchTerm("");}}
                placeholder="EUR"
                className="w-full h-12 border border-[#0A1F44] cursor-pointer bg-white 
                rounded-md px-8" />
            <FontAwesomeIcon icon={faAngleDown}
            onClick={() => setIsOpen((prev) => !prev)} 
            className={`absolute top-1/2 right-3 -translate-y-1/2 transition-transform
            duration-200 ${isOpen ? "rotate-180" : ""}`} />

            {isOpen && (
                <div className="absolute top-full left-0 w-full max-w-sm mx-auto 
                   z-10 bg-white border rounded-xl shadow-lg max-h-60 overflow-y-auto">
                {visibleCurrencies.map((c) => 
                (<div key={c} className="hover:bg-indigo-200 py-2 w-full text-center"
                onClick={() => 
                {onSelect(c); setSearchTerm(""); setIsOpen(false); }}>{c}</div>))}

                </div>
            )}

        </div>

    )
}