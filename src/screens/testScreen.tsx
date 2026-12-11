import React, {memo, useState} from 'react';
import {FlatList, Text, TextInput, TouchableOpacity} from 'react-native';

type user = {
  id: string;
  name: string;
};
const LandingScreen = () => {
  const [card, setCard] = useState<user[]>([
    {id: '1', name: 'MAT'},
    {id: '2', name: 'cat'},
    {id: '3', name: 'bat'},
    {id: '4', name: 'aple'},
    {id: '5', name: 'Mac'},
    {id: '6', name: 'food'},
    {id: '7', name: 'good'},
  ]);
  const [value,setValue]=useState<any>('')

  const handleadd=()=>{
    const newId=card.length+1;
let obj={
    id:newId.toString(),
    name: value
}

setCard(prev => [...prev, obj]);
  }

  const handleDelete=(id)=>{
    setCard(prev=>card.filter(i=>i.id!==id))
  }

  const handleSearch=(str)=>{
    let exacterach=card.filter((item)=>item.name.toLowerCase()===str.toLowerCase())
    let similarMATCH=card.filter((item)=>item.name.toLowerCase().includes(str.toLowerCase()))
    let final=[...exacterach,...similarMATCH]
    setCard(final)
  }
  return (
    <>
    <TextInput
    onChange={setValue}
    value={value}
    placeholder='Enter ur text'
    />
    <FlatList
      data={card}
      keyExtractor={item => item.id}
      renderItem={({item}) => (<>
      <Text>{item.name}</Text>
      <TouchableOpacity>
        <Text>edit</Text>
      </TouchableOpacity> 
      <TouchableOpacity>
        <Text>delete</Text>
      </TouchableOpacity> 
      <TouchableOpacity onPress={handleadd}>
        <Text>add</Text>
      </TouchableOpacity>
      </>
      
    )}
    />
    </>
    
  );
};
