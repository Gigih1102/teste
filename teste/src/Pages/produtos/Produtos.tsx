import banner_1 from '../../assets/5563ded0-21fe-4813-a200-00e665f7ba9d.jpg'
import '.Produtos.css';

export default function Produtos() {

return(
        <main>

         <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="./assets/banner (1).png" className="d-block w-100" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src="./assets/banner (1).png" className="d-block w-100" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src="./assets/banner (1).png" className="d-block w-100" alt="..."/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>

            <section className="cards">

                <div className="card">

                    <img src="../secao_produtos/assets/DropDadoCostasPreta.png" alt=""/>

                    <h2>drop lock</h2>

                </div>

                <div className="card">

                    <img src="../secao_produtos/assets/DropMaskFrente.png" alt=""/>

                    <h2>mask off
                        black
                    </h2>

                </div>

                <div className="card">

                    <img src="../secao_produtos/assets/DropCaveira2.png" alt=""/>

                    <h2>skull drop
                        white
                    </h2>

                </div>

                <div className="card">

                    <img src="assets/DropDadoFrente.png" alt=""/>

                    <h2>drop lock
                        white
                    </h2>

                </div>

            </section>

    

    </main>

)
}