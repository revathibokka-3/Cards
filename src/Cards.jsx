
function Cards() {
  let arr=[
   
    {id:1,content: "Prabhas is one of the most popular actors in Indian cinema, especially known for his work in Telugu films. His full name is Uppalapati Venkata Suryanarayana Prabhas Raju. He became famous across the world after acting in the movie series Baahubali: The Beginning and Baahubali 2: The Conclusion. Prabhas is admired for his powerful acting, humble nature, and dedication to his roles. He has a huge fan following and continues to entertain audiences with action movies."},
   
   {id:2,content:"Nani is a popular Telugu actor and producer known for his natural acting style and charming screen presence. His real name is Ghanta Naveen Babu, but he is widely known as Nani. He started his career as an assistant director and later became a successful actor in Telugu cinema. Nani gained popularity through movies like Eega, Jersey, and Hi Nanna. He is often called the “Natural Star” because of his simple and realistic performances. Nani is loved by audiences for his emotional acting, comedy timing, and versatile roles."},
   {id:3,content:"Dulquer Salmaan, popularly known as DQ, is a famous Indian actor, singer, and producer who mainly works in Malayalam cinema. He is the son of legendary actor Mammootty. Dulquer became popular for his stylish looks, charming personality, and versatile acting skills. He has acted in many successful movies such as Sita Ramam, Charlie, and Mahanati. DQ has fans across India and is loved for his romantic, emotional, and energetic performances."},
  ]
  let result=arr.map((item,ind)=>{
    return(
      <div className="card" key={item.id}>
        <h1>{item.id}</h1>
        <p>
          {item.content}
        </p>
        <button className='btn'>Read More</button>

      </div>
    )
  });
  return (
    <div>
      <div className='container'>
        {result}
      </div>
    </div>
  )
}

export default Cards;
