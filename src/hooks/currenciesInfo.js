import { useState, useEffect } from "react"

const currenciesInfo = () => {
  const [currencies, setCurrencies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCurrency = async () => {
      setLoading(true)

      try {
        const response = await fetch(
          "https://v6.exchangerate-api.com/v6/c6ad71a649a4f801539df0e2/latest/USD"
        )
        const data = await response.json()
        setCurrencies(Object.keys(data.conversion_rates || {}))
      } catch (err) {
        setError("Currency not found")
      } finally {
        setLoading(false)
      }
    }

    fetchCurrency()
  }, [])

  return { currencies, loading, error }
}

export default currenciesInfo
