export interface IFormInput {
    title: string,
    description: string,
    price: number,
    category: string,
    image: string
}

export interface ILoginFormInput {
    username: string,
    password: string,
  
}
export interface IRegisterFormInput {
    username: string,
    email:string,
    password: string,
}

export interface ICartProps {
  id: string
  image: string
  title: string
  price: number
  category: string
  quantity:number
}