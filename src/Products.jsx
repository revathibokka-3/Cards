
function Items(){
    let products=[
        {
            id:1,
            name:"iphone 16",
            price:80000,
            rating:4.5,
            img:"https://static1.xdaimages.com/wordpress/wp-content/uploads/2024/09/iphone-16-pro-max-xda-review07442.jpg"
        },
        {
            id:2,
            name:"Samsung s24",
            price:85000,
            rating:4.8,
            img:"https://images.samsung.com/is/image/samsung/p6pim/fr/sm-s926bzvdeub/gallery/fr-galaxy-s24-plus-sm-s926bzvdeub-thumb-540305036"

        },
        {
            id:3,
            name:"Oneplus",
            price:40000,
            rating:4.4,
            img:"https://images.fonearena.com/blog/wp-content/uploads/2023/06/OnePlus-11R-Fonearena-1-1024x640.jpg"
        },
        {
            id:4,
            name:"Vivo plus",
            price:30000,
            rating:4.5,
            img:"https://cdn.beebom.com/mobile/vivo-y300-plus-5g-front-and-back-2.png"
        },
        {
            id:5,
            name:"Realme GT",
            price:50000,
            rating:4.6,
            img:"https://entrepreneursaathi.com/wp-content/uploads/2023/07/Realme-GT-Neo-6-Pro-Image-scaled.jpg"
        },
        {
            id:6,
            name:"Redmi Note 13",
            price:25000,
            rating:4.5,
            img:"https://i02.appmifile.com/mi-com-product/fly-birds/redmi-note-13/PC/d8f6ebed76d8105afd8e7b72c80ba38e.png"
        },
        {
            id:7,
            name:"Oppo A75",
            price:30000,
            rating:4.8,
            img:"https://i.ytimg.com/vi/GqwnHhcCN7c/maxresdefault.jpg"
        },
        {
            id:8,
            name:"iphone 15",
            price:70000,
            rating:4.7,
            img:"https://st1.techlusive.in/wp-content/uploads/2023/02/iPhone-15-1.jpg"
        },
        {
            id:9,
            name:"IQQ Pro",
            price:40000,
            rating:4.5,
            img:"https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2024/11/iqoo-13-1-1731462726.jpg"
        },
        {
            id:10,
            name:"Nothing",
            price:60000,
            rating:4.8,
            img:"https://cdn.mos.cms.futurecdn.net/MzbsVFkd8RuqGMRbDytw8-1200-80.jpg"
        }
    ];
        let result=products.map((item,ind)=>{
            return(
                <div className="card" key={item.id}>
                    <img src={item.img} alt="" className='image'/>
                    <h1>{item.name}</h1>
                    <h3>{item.price}</h3>
                    <h5>{item.rating}</h5>
                    <button className='btn'>Buy Now</button>
                </div>
            )

        });
        
    return(
        <div>
            <div className='container'>
                {result}
            </div>
        </div>
    )

    }
 export default Items;
 