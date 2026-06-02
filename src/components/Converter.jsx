import { useEffect, useState } from "react";
import currenciesInfo from "../hooks/currenciesInfo";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUpDown } from '@fortawesome/free-solid-svg-icons'
import { setNumber } from "../utils/input";


function Converter() {
    const [amount, setAmount] = useState("1")
    const [fromcurrencies, setFromCurrencies] = useState("USD")
    const [toCurrencies, setToCurrencies] = useState("PKR")
    const [convertedAmount, setConvertedAmount] = useState("")
    const [exchangerate, setExchangerate] = useState("")

    const fetchconvert = async () => {
        try {
            const response = await fetch(
                `https://v6.exchangerate-api.com/v6/c6ad71a649a4f801539df0e2/pair/${fromcurrencies}/${toCurrencies}/${amount}`
            )            
            const data = await response.json()
            setConvertedAmount(data.conversion_result)
            setExchangerate(data.conversion_rate)
            console.log(data)
            // setConvertedAmount(Object.keys())
        } catch (error) {
            console.error("This is invalid")
        }
    }
    useEffect(() => {
      fetchconvert()
    }, [amount, fromcurrencies, toCurrencies])
    
  

    const { currencies, loading, error } = currenciesInfo()



    return (
        <>
            <div className="container ">
                <div className="head flex justify-center">
                    <h1 className="text-[45px] font-bold text-white m-20 ">Currency Exchange</h1>
                </div>
                <div className="flex items-center justify-center">
                    <div className="box h-[500px]  w-[400px]  bg-white flex items-center flex-col  ">
                        <h2 className="text-[20px] font-medium mt-4">
                            Converter
                        </h2>
                        <div className="rate">
                            <h1 className="font-bold text-2xl mt-4">
                                1 {toCurrencies} = {exchangerate} {fromcurrencies}
                            </h1>
                        </div>
                        <div className="convert  ">
                            <div className="input1 h-[75px] w-[350px] border-2 border-gray-400 rounded-2xl mt-5 p-3 flex justify-between ">
                                <input
                                    type="text"
                                    value={amount}
                                    className="h-[50px] w-[200px] outline-none"
                                    onChange={(e) => setNumber(e.target.value, setAmount)}
                                />
                                <select name="currency" id="currency" className="h-[50px] w-[80px] border-l-2 border-gray-400 p-3 outline-none   " onChange={(e) => setFromCurrencies(e.target.value)}>
                                    {
                                        currencies.map((item) => {
                                            return <option key={item} value={item}>{item}</option>
                                        })
                                    }
                                </select>
                            </div>
                            <div className="icon flex justify-center my-5 text-3xl text-gray-700">
                                <FontAwesomeIcon icon={faUpDown} />
                            </div>

                            <div className="output h-[75px] w-[350px] border-2 border-gray-400 rounded-2xl mt-5 p-3 flex justify-between">
                                <input
                                    type="text"
                                    readOnly
                                    className="h-[50px] w-[200px] outline-none"
                                    value={convertedAmount || ""}
                                // onChange={(e) => setNumber(e.target.value, setAmount)}
                                />
                                <select name="currency" id="currency " className="h-[50px] w-[80px] border-l-2 border-gray-400 p-3 outline-none" onChange={(e) => setToCurrencies(e.target.value)}>
                                    {
                                        currencies.map((item) => {
                                            return <option key={item} value={item}>{item}</option>
                                        })
                                    }
                                </select>
                            </div>
                        </div>
                        <button className="h-[65px] w-[150px] border-2 border-cyan-700 bg-cyan-500 mt-9 rounded-full" onClick={fetchconvert}>Convert</button>

                    </div>
                </div>
            </div>
        </>
    )
}


export default Converter