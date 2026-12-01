const gallery=[
  {src:"/images/footpic1.jpeg",alt:"Fashion shopping collection"},
  {src:"/images/footpic2.jpeg",alt:"Modern clothing style"},
  {src:"/images/footpic3.jpeg",alt:"Fashion wardrobe inspiration"},
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#151217] px-4 py-10 sm:px-7 lg:px-10 lg:py-12">
      <div className="mx-auto grid max-w-[1640px] grid-cols-1 gap-5 md:grid-cols-3" data-aos="fade-up">
        {gallery.map((item, index) => (
          <div
            key={item.src}
            className="h-64 overflow-hidden bg-black sm:h-72 lg:h-80"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="gallery-image h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </footer>
  );
}
