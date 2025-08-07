
// This script renders all 11 properties on the all-properties.html page

const properties = [
  {
    year: "2024",
    name: "Haig",
    address: "Van buren st quincy, illinois(il), 62301",
    size: "925 Sq.ft",
    bath: "3 Bath",
    bed: "2 Bed",
    price: "$24,458 USD",
    image: "./assets/image/properties/propertie-1.svg",
  },
  {
    year: "2023",
    name: "Broadway",
    address: "2nd Ave, New York, NY, 10003",
    size: "1100 Sq.ft",
    bath: "2 Bath",
    bed: "3 Bed",
    price: "$30,000 USD",
    image: "./assets/image/properties/propertie-2.png",
  },
  {
    year: "2022",
    name: "Palm Grove",
    address: "Palm St, Los Angeles, CA, 90001",
    size: "800 Sq.ft",
    bath: "1 Bath",
    bed: "2 Bed",
    price: "$22,000 USD",
    image: "./assets/image/properties/propertie-3.png",
  },
  {
    year: "2021",
    name: "Cedar Heights",
    address: "Maple St, Austin, TX, 73301",
    size: "950 Sq.ft",
    bath: "2 Bath",
    bed: "3 Bed",
    price: "$28,750 USD",
    image: "./assets/image/properties/propertie-4.png",
  },
  {
    year: "2020",
    name: "Ocean Breeze",
    address: "Beach Blvd, Miami, FL, 33101",
    size: "1020 Sq.ft",
    bath: "2 Bath",
    bed: "2 Bed",
    price: "$35,500 USD",
    image: "./assets/image/properties/propertie-5.png",
  },
  {
    year: "2019",
    name: "Sunset Villa",
    address: "Sunset Dr, Phoenix, AZ, 85001",
    size: "870 Sq.ft",
    bath: "2 Bath",
    bed: "2 Bed",
    price: "$25,600 USD",
    image: "./assets/image/properties/propertie-6.jpg",
  },
  {
    year: "2018",
    name: "Green Hills",
    address: "Hilltop Rd, Denver, CO, 80201",
    size: "920 Sq.ft",
    bath: "1 Bath",
    bed: "2 Bed",
    price: "$23,700 USD",
    image: "./assets/image/properties/propertie-7.jpg",
  },
  {
    year: "2017",
    name: "Willow Estate",
    address: "Willow Way, Seattle, WA, 98101",
    size: "1150 Sq.ft",
    bath: "3 Bath",
    bed: "3 Bed",
    price: "$40,000 USD",
    image: "./assets/image/properties/propertie-8.jpg",
  },
  {
    year: "2016",
    name: "Lakeview",
    address: "Lakeside Dr, Chicago, IL, 60007",
    size: "1000 Sq.ft",
    bath: "2 Bath",
    bed: "2 Bed",
    price: "$32,900 USD",
    image: "./assets/image/properties/propertie-9.jpg",
  },
  {
    year: "2015",
    name: "River Bend",
    address: "Riverside St, Dallas, TX, 75001",
    size: "850 Sq.ft",
    bath: "1 Bath",
    bed: "1 Bed",
    price: "$20,800 USD",
    image: "./assets/image/properties/propertie-4.png",
  },
  {
    year: "2014",
    name: "Skyline Tower",
    address: "Main St, San Francisco, CA, 94101",
    size: "1200 Sq.ft",
    bath: "3 Bath",
    bed: "3 Bed",
    price: "$45,200 USD",
    image: "./assets/image/properties/propertie-5.png",
  },
];

document.addEventListener("DOMContentLoaded", function () {
  const allList = document.getElementById("all-properties-list");
  if (!allList) return;
  allList.innerHTML = properties.map((p) => `
    <div class="property_card">
      <figure><img src="${p.image}" alt="${p.name}"></figure>
      <div class="property_content">
        <div class="property_heading">
          <p class="p-md">${p.year}</p>
          <h2 class="h2">${p.name}</h2>
        </div>
        <hr>
        <div class="property_details">
          <address class="p-md">${p.address}</address>
          <p class="p-md">
            <span>${p.size.replace(/\s*sq\.?ft\.?/i, match => ` <sup>${match.trim()}</sup>`)}</span>
            <span class="opacity-10 p-xl">/</span>
            <span>${p.bath}</span>
            <span class="opacity-10 p-xl">/</span>
            <span>${p.bed}</span>
          </p>
        </div>
        <div class="property_footer">
          <span class="h6">${p.price}</span>
        </div>
      </div>
    </div>
  `).join("");
});
