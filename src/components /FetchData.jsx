import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
function FetchData() {
  let [Data, setData] = useState([]);

  let API =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false";

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      })
  });

  console.log(Data);

  return (
    <>
      <h1>Today's Cryptocurrency Prices</h1>

      <Table responsive="sm">
        <thead>
          <tr>
            <th>Id</th>
            <th>Rank</th>
            <th>coin</th>
            <th>name</th>
            <th>symble</th>
            <th>price</th>
            <th>Market Cap</th>
          </tr>
        </thead>

        {Data.map((x,key) => {
          return (
            <tbody>
              <tr>
                <td>{key+1}</td>
                <td>{x.id}</td>
                <td>{x.symbol}</td>
                <td>{x.name}</td>
                <td><img src={x.image} style={{width:"50px", height:"30px"}}/>   </td>
                <td>{x.current_price}</td>
                <td>{x.market_cap}</td>
              </tr>
            </tbody>
          );
        })}






      </Table>
    </>
  );
}

export default FetchData;
