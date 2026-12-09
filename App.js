import React, { useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  SafeAreaView, View, Text, ScrollView, TouchableOpacity,
  TextInput, StatusBar, Linking, Alert
} from "react-native";

const GREEN = "#35E58A";
const BG = "#07130F";
const PANEL = "#11221B";
const MUTED = "#91A79A";

const demoMatches = [
  { id: "1", league: "Premier League", home: "Arsenal", away: "Chelsea", time: "20:00", status: "Próximo", date: "Hoje" },
  { id: "2", league: "La Liga", home: "Barcelona", away: "Real Madrid", time: "21:00", status: "Próximo", date: "Amanhã" },
  { id: "3", league: "Serie A", home: "Inter", away: "Milan", time: "18:45", status: "Próximo", date: "Amanhã" },
  { id: "4", league: "Liga dos Campeões", home: "Bayern", away: "PSG", time: "20:00", status: "Próximo", date: "Quarta-feira" },
  { id: "5", league: "Moçambique", home: "Ferroviário", away: "Black Bulls", time: "15:00", status: "Próximo", date: "Sábado" }
];

function Pill({ children, active, onPress }) {
  return <TouchableOpacity onPress={onPress} style={{paddingVertical:9,paddingHorizontal:15,borderRadius:22,backgroundColor:active?GREEN:PANEL,marginRight:8}}>
    <Text style={{color:active?BG:"#DCE9E1",fontWeight:"700"}}>{children}</Text>
  </TouchableOpacity>;
}
function MatchCard({ match, favorite, onFavorite, onWatch }) {
  return <View style={{backgroundColor:PANEL,borderRadius:18,padding:16,marginBottom:12,borderWidth:1,borderColor:"#1D382B"}}>
    <View style={{flexDirection:"row",justifyContent:"space-between",marginBottom:14}}>
      <Text style={{color:MUTED,fontSize:12,fontWeight:"700"}}>{match.league.toUpperCase()}</Text>
      <Text style={{color:GREEN,fontSize:12,fontWeight:"700"}}>{match.date} · {match.time}</Text>
    </View>
    <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}>
      <Text style={{color:"#FFF",fontSize:17,fontWeight:"800",flex:1}}>{match.home}</Text>
      <Text style={{color:MUTED,fontWeight:"800",marginHorizontal:10}}>VS</Text>
      <Text style={{color:"#FFF",fontSize:17,fontWeight:"800",flex:1,textAlign:"right"}}>{match.away}</Text>
    </View>
    <View style={{height:1,backgroundColor:"#244333",marginVertical:14}}/>
    <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <TouchableOpacity onPress={onFavorite}><Text style={{color:favorite?GREEN:MUTED,fontWeight:"700"}}>{favorite?"★ Guardado":"☆ Favorito"}</Text></TouchableOpacity>
      <TouchableOpacity onPress={onWatch} style={{backgroundColor:"#1E3A2C",paddingVertical:9,paddingHorizontal:14,borderRadius:10}}>
        <Text style={{color:GREEN,fontWeight:"800"}}>Ver opções ↗</Text>
      </TouchableOpacity>
    </View>
  </View>;
}
export default function App() {
  const [tab,setTab] = useState("Início");
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("Todos");
  const [favorites,setFavorites] = useState([]);
  const [favoritesLoaded,setFavoritesLoaded] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem("bolaplay:favorites")
      .then(raw => { if (raw) setFavorites(JSON.parse(raw)); })
      .catch(() => {})
      .finally(() => setFavoritesLoaded(true));
  }, []);
  useEffect(() => {
    if (favoritesLoaded) {
      AsyncStorage.setItem("bolaplay:favorites", JSON.stringify(favorites)).catch(() => {});
    }
  }, [favorites, favoritesLoaded]);
  const matches = useMemo(()=>demoMatches.filter(m =>
    (filter==="Todos" || m.league===filter) &&
    (m.home+" "+m.away+" "+m.league).toLowerCase().includes(query.toLowerCase())
  ),[query,filter]);
  const toggleFavorite = id => setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const watch = () => Alert.alert(
    "Transmissões oficiais",
    "Esta versão ainda não tem um catálogo de vídeos integrado. Quando houver uma transmissão gratuita oficial, a BolaPlay poderá abrir a página do canal ou do organizador. Não são fornecidos streams não autorizados."
  );
  const tabs = ["Início","Jogos","Competições","Favoritos"];
  return <SafeAreaView style={{flex:1,backgroundColor:BG}}>
    <StatusBar barStyle="light-content" backgroundColor={BG}/>
    <View style={{paddingHorizontal:20,paddingTop:12,paddingBottom:16,flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <View><Text style={{color:"#FFF",fontSize:26,fontWeight:"900",letterSpacing:-1}}>BOLA<Text style={{color:GREEN}}>PLAY</Text></Text><Text style={{color:MUTED,fontSize:11,letterSpacing:2}}>O FUTEBOL A UM TOQUE</Text></View>
      <View style={{backgroundColor:"#173326",padding:10,borderRadius:13}}><Text style={{color:GREEN,fontWeight:"900"}}>BP</Text></View>
    </View>
    <View style={{flexDirection:"row",paddingHorizontal:16,marginBottom:14}}>
      {tabs.map(t=><Pill key={t} active={tab===t} onPress={()=>setTab(t)}>{t}</Pill>)}
    </View>
    <ScrollView contentContainerStyle={{paddingHorizontal:18,paddingBottom:30}}>
      <View style={{backgroundColor:"#173A2A",borderRadius:20,padding:20,marginBottom:20}}>
        <Text style={{color:GREEN,fontWeight:"800",fontSize:12,letterSpacing:1.5}}>BEM-VINDO À BOLAPLAY</Text>
        <Text style={{color:"#FFF",fontSize:27,fontWeight:"900",marginTop:8}}>A paixão pelo{"\n"}futebol vive aqui.</Text>
        <Text style={{color:"#C2D8CA",marginTop:8,lineHeight:20}}>Acompanha jogos, descobre competições e guarda as tuas equipas favoritas.</Text>
      </View>
      <Text style={{color:"#FFF",fontSize:20,fontWeight:"900",marginBottom:12}}>
        {tab==="Favoritos"?"Os teus favoritos":tab==="Competições"?"Competições em destaque":tab==="Jogos"?"Todos os jogos":"Agenda de jogos"}
      </Text>
      {tab==="Competições" ? ["Premier League","La Liga","Serie A","Bundesliga","Ligue 1","Liga dos Campeões","Liga Moçambicana"].map((l,i)=>
        <TouchableOpacity key={l} onPress={()=>{setFilter(l);setTab("Jogos");}} style={{backgroundColor:PANEL,padding:17,borderRadius:14,marginBottom:9,flexDirection:"row",justifyContent:"space-between"}}>
          <Text style={{color:"#FFF",fontWeight:"800"}}>{l}</Text><Text style={{color:GREEN}}>Explorar →</Text>
        </TouchableOpacity>
      ) : <>
        <TextInput value={query} onChangeText={setQuery} placeholder="Pesquisar equipa ou competição..." placeholderTextColor="#71877A" style={{backgroundColor:PANEL,color:"#FFF",padding:14,borderRadius:13,marginBottom:12,borderWidth:1,borderColor:"#244333"}}/>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:14}}>
          {["Todos","Premier League","La Liga","Serie A","Liga dos Campeões","Moçambique"].map(f=><Pill key={f} active={filter===f} onPress={()=>setFilter(f)}>{f}</Pill>)}
        </ScrollView>
        {(tab==="Favoritos"?matches.filter(m=>favorites.includes(m.id)):matches).map(m=>
          <MatchCard key={m.id} match={m} favorite={favorites.includes(m.id)} onFavorite={()=>toggleFavorite(m.id)} onWatch={watch}/>
        )}
        {(tab==="Favoritos"?matches.filter(m=>favorites.includes(m.id)):matches).length===0 && <Text style={{color:MUTED,textAlign:"center",marginTop:25}}>Ainda não há jogos nesta lista.</Text>}
      </>}
      <View style={{padding:15,backgroundColor:"#0D1C15",borderRadius:14,marginTop:10}}>
        <Text style={{color:GREEN,fontWeight:"800",marginBottom:5}}>NOTA SOBRE TRANSMISSÕES</Text>
        <Text style={{color:MUTED,fontSize:12,lineHeight:18}}>Esta versão inicial usa jogos demonstrativos. A BolaPlay só deverá ligar a transmissões autorizadas, gratuitas ou disponibilizadas oficialmente pelos detentores dos direitos. Não inclui streams piratas.</Text>
      </View>
    </ScrollView>
    <View style={{borderTopWidth:1,borderTopColor:"#1D382B",padding:12,alignItems:"center"}}>
      <Text style={{color:MUTED,fontSize:11}}>BolaPlay · MVP Android 1.1</Text>
    </View>
  </SafeAreaView>;
}
