import AsyncStorage from "@react-native-async-storage/async-storage"
import{useState, useEffect} from "react"
import { View,Text,TextInput,Button,StyleSheet,TouchableOpacity,FlatList} from "react-native"

export  default  function  Fruit(){
    const [Fruit,setFruit] = useState("")
    const  [allFruit,setAllFruit] = useState<string[]>([])
   

   useEffect(()=>{
     loadfruit ()
   },[])
     
    async function  addFruit(){
        if  (!Fruit) return

        const  newFruit = [...allFruit,Fruit]
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit',JSON.stringify(newFruit))
        setFruit('')
    }

    async function loadfruit() {
        const data=await AsyncStorage.getItem('allFruit')
        setAllFruit(data? JSON.parse(data): [])
    }

    async function clearFruit() {
        await AsyncStorage.removeItem('allfruit')
        setAllFruit([])
    }
     //['banana','coconut'] ->Array
        async function removeFruit(index : Number){
        const newFruit= allFruit.filter((_, i) => i !=index)
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit',JSON.stringify(newFruit))
    }
        
    return (
        <View style={styles.container}>
        <View style={{
            width  : "80%",
            flexDirection: "row",
            marginTop : 20,
            alignItems : "center"
        }}>
            <TextInput
             style={styles.input}
             placeholder="กรอกผลไม้"
             value={Fruit}
             onChangeText={setFruit}
            />
            <TouchableOpacity style={{
                backgroundColor:"pink",
                flex:1,
                padding:10,
                 margin:5 }} 
            onPress={addFruit}
            >
           <Text style={{textAlign:'center'}}>เพิ่ม</Text>
            </TouchableOpacity >
            </View>
            <TouchableOpacity onPress={clearFruit}>
                 <Text>ล้างข้อมูล</Text>
            </TouchableOpacity>
            <FlatList
               data={allFruit}
               keyExtractor={(_,index)=>index.toString()}
               renderItem={({item, index})=>(
            < View style={{
                backgroundColor: "skyblue",
                margin : 2,
                padding :10,
                width : "80%",
                flexDirection: "row",
                gap :10,
                justifyContent : "space-between"
            }}>
            <Text>{index} - {item}</Text>
            <TouchableOpacity style={{ 
                backgroundColor:'red',
                padding:5,
                }}onPress={() => removeFruit(index)}>
                <Text>ลบ</Text>
            </TouchableOpacity>
            </View>
               )}
               
            />
        </View>
    )
 }

 const styles=StyleSheet.create({
input : {
    width:"80%",
    borderWidth: 1
},
textTitle :{
    fontSize:18,
    fontWeight :700
},
container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    gap:10
}
})