import './OrderPage.css'
import logo from "../../images/iteration-1-images/logo.svg"
import { useHistory,Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from 'react'
import axios from 'axios';

const OrderPage = ( {setOrderData} ) => {
  const [count,setCount] = useState(1);
  const history = useHistory();
  const {
  register,
  handleSubmit,
  watch,
  } = useForm();

  const ingredients = [
      "Pepperoni",
      "Sucuk",
      "Kanada Jambonu",
      "Tavuk Izgara",
      "Soğan",
      "Domates",
      "Mısır",
      "Jalapeno",
      "Sarımsak",
      "Biber",
      "Ananas",
      "Kabak",
      "Mantar",
      "Zeytin",
  ];

  const sizePrices = {
      S: 15,
      M: 25,
      L: 35,
  };

  const doughPrices = {
      ince: 10,
      normal: 20,
      kalin: 30,
  };
  
  const selectedIngredients = watch("ingredients") || [];
  const sizePrice = sizePrices[watch("size")] || 0;
  const doughPrice = doughPrices[watch("dough")] || 0;

  const onError = (errors) => {
      const messages = Object.values(errors)
          .map((error) => error.message)
          .join("\n");

      alert(messages);
  };

const submitForm = (data) => {
  setOrderData({
      ...data,
      count,            
  });
  axios
  .post("https://reqres.in/api/pizza",
      {
          ...data,
          count,
      },
      {
          headers:{
              "x-api-key": "free_user_3GK9p5Ky4aO1vGCJ41H0kixupGM",
          },
      }
  )
  .then((response)=>{
      console.log(response.data);
      history.push("/success");
  })
  .catch((error) => {
      console.log(error);
      alert("Sipariş oluşturulamadı.");
  })
  .finally(()=>{
      console.log("Ok...");
  });
};


  return (
      <div className="orderPage">
          <div className="orderNav">
              <img 
                  src={logo} className='logo'
              />
              <p className='orderNavText'>
                  <Link className='orderHomeLink' to="/">Anasayfa</Link>
                   - Seçenekler - 
                   <span className='orderNavText1'>Sipariş Oluşturuluyor</span>
              </p>
          </div>
          <main className='orderMain'>
            <div className='orderDescription'>
              <h4>Position Absolute Acı Pizza</h4>
              <div className='priceInfo'>
                  <span className='price'>85.50₺</span>
                    <div className="rating ">
                      <span>4.9</span>
                      <span>(200)</span>
                  </div>
              </div>
              <p className='descriptionText'>
                  Frontent Dev olarak position:absolute kullanıyorsan bu çok acı pizza 
                  tam sana göre.Pizza domates, peynir ve genellikle çetişli diğer 
                  malzemelerle kaplanmış daha sonra geleneksel olarak odun ateşinde bir
                  fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak düzleştirilmiş 
                  mayalı buğday bazlı hamurdan oluşturulan İtalyan kökenli lezzetli bir 
                  yemektir. Küçük bir pizzaya bazen pizzetta denir.
              </p>
            </div>  
              <form onSubmit={handleSubmit(submitForm,onError)}>
                  <div className='nameInput'>
                      <label>
                          İsim<span style={{ color: "red" }}> *</span>
                      </label>
                      <input
                      type="text"
                      id="name"
                      placeholder="İsminizi girin"
                          {...register("name", {
                          required: "İsim alanı zorunludur.",
                          minLength: {
                          value: 3,
                          message: "En az 3 karakter giriniz.",
                          },
                      })}
                      />
                  </div>
                  <div className='pizzaSettings'>
                      <div className="sizeOptions">
                          <h4>Boyut Seç<span style={{ color: "red" }}> * </span></h4>
                          <label>
                              <input
                              type="radio"
                              value="S"
                              {...register("size", {
                                  required: "Lütfen bir pizza boyutu seçin.",
                              })}
                              />
                              Küçük
                          </label>

                          <label>
                              <input
                              type="radio"
                              value="M"
                              {...register("size", {
                                  required: "Lütfen bir pizza boyutu seçin."
                              })}
                              />
                              Orta
                          </label>

                          <label>
                              <input
                              type="radio"
                              value="L"
                              {...register("size", {
                                  required: "Lütfen bir pizza boyutu seçin."
                              })}
                              />
                              Büyük
                          </label>
                      </div>
                      <div className=''>
                          <h4>Hamur Seç<span style={{ color: "red" }}> * </span></h4>
                          <select
                              {...register("dough", {
                                  required: "Lütfen pizza hamuru seçiniz."
                              })}
                          >
                          <option value="">Hamur Kalınlığı Seç</option>
                          <option value="ince">İnce</option>
                          <option value="normal">Normal</option>
                          <option value="kalin">Kalın</option>
                          </select>
                      </div>
                  </div>
                  
                  <div className='ingredients'>
                      <h4>Ek Malzemeler</h4>
                      <p>En fazla 10 malzeme seçebilirsiniz 5₺</p>

                      <div className="ingredientsList">
                          {ingredients.map((ingredient) => (
                          <label key={ingredient} htmlFor={ingredient}>
                              <input
                              id={ingredient}
                              type="checkbox"
                              value={ingredient}
                              {...register("ingredients", {
                                  validate: (value) => {
                                      if (!value || value.length < 3) {
                                      return "En az 3 malzeme seçmelisiniz.";
                                      }

                                      if (value.length > 10) {
                                      return "En fazla 10 malzeme seçebilirsiniz.";
                                      }

                                      return true;}
                              })}
                              />
                              {ingredient}
                          </label>
                          ))}
                      </div>
                  </div>
                  <div className='orderNote'>
                      <h4>Sipariş Notu</h4>
                      <textarea
                      id="note"
                      placeholder="Siparişine eklemek istediğin bir not var mı?"
                      {...register("note")}
                      />
                  </div>
                  <div className="bottomSection">
                      <div className="quantitySelector">
                          <button
                              type="button"
                              className="orderButton"
                              onClick={() => count === 1 ? setCount(1) : setCount(count - 1)}
                          >
                              -
                          </button>

                          <span className='orderCount'>{count}</span>

                          <button
                              type="button"
                              className="orderButton"
                              onClick={() => setCount(count + 1)}
                          >
                              +
                          </button>
                      </div>

                      <div className="orderSummary">
                          <h4 className='orderSummaryTitle'>Sipariş Toplamı</h4>

                          <div className="summaryRow">
                            <span>Seçimler</span>
                            <span>{selectedIngredients.length * 5}₺</span>
                          </div>

                          <div className="summaryRow total">
                            <span>Toplam</span>
                            <span data-cy="totalPrice" >
                                {(85.50+(selectedIngredients.length * 5)+sizePrice+doughPrice)*count}₺
                            </span>
                          </div>

                          <button className="submitButton" type="submit" >
                              Sipariş Ver
                          </button>
                      </div>
                  </div>    
              </form>  
              
          </main> 
      </div>
    
  );
};

export default OrderPage;