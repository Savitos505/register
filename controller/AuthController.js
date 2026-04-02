import Role from "../model/Role.js";



class Authcontroler{
    async register(req,res){
        try{

        }catch(e){
            console.log(e);
            res.json({message:e})
            
        }
    }

    async login(req,res){
        try{

        }catch(e){
            console.log(e);
            res.json({message:e})
            
        }
    }

    async getUser(req,res){
        try{

        }catch(e){
            console.log(e);
            res.json({message:e})
            
        }
    }

    async CreateRoles(req,res){
        try{
            const  user = new Role()
            const admin = new Role({value:"ADMIN"})
            await user.save()
            await admin.save()
            res.json({message:"roles created succes"})

        }catch(e){
            console.log(e);
            res.json({message:e})
            
        }
    }






}
export default new Authcontroler