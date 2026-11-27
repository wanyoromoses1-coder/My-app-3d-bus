import React, { useState } from "react";
import {
  SafeAreaView, View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar
} from "react-native";

const games = [
  { id: "1", title: "Neon Racer", category: "Racing", icon: "🏎️", color: "#263B78", description: "Race through glowing city streets." },
  { id: "2", title: "Sky Quest", category: "Adventure", icon: "🚀", color: "#493078", description: "Explore new worlds and collect stars." },
  { id: "3", title: "Block Master", category: "Puzzle", icon: "🧩", color: "#245C60", description: "Solve clever puzzles, one level at a time." },
  { id: "4", title: "Goal Legends", category: "Sports", icon: "⚽", color: "#5B4527", description: "Take on fun football challenges." },
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const visibleGames = games.filter(g =>
    (tab === "Home" || tab === "Games" || g.category === tab) &&
    (g.title.toLowerCase().includes(search.toLowerCase()) ||
     g.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090D1A" />
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>WELCOME TO</Text>
          <Text style={styles.logo}>MY <Text style={styles.logoAccent}>APP</Text></Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarText}>🎮</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTag}>YOUR NEXT ADVENTURE STARTS HERE</Text>
          <Text style={styles.heroTitle}>PLAY MORE.{"\n"}HAVE FUN.</Text>
          <Text style={styles.heroCopy}>Discover games and find your next favourite.</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setTab("Games")}>
            <Text style={styles.primaryButtonText}>EXPLORE GAMES  ›</Text>
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>👾</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{selected ? selected.title : "Featured games"}</Text>
          <Text style={styles.sectionLink} onPress={() => { setSelected(null); setTab("Games"); }}>SEE ALL</Text>
        </View>

        {selected ? (
          <View style={styles.detailCard}>
            <Text style={styles.detailIcon}>{selected.icon}</Text>
            <Text style={styles.gameTitle}>{selected.title}</Text>
            <Text style={styles.gameCategory}>{selected.category}</Text>
            <Text style={styles.gameDescription}>{selected.description}</Text>
            <Text style={styles.note}>Game launch will be connected when you add playable game files.</Text>
            <TouchableOpacity style={styles.primaryButton} onPress={() => setSelected(null)}>
              <Text style={styles.primaryButtonText}>BACK TO GAMES</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.grid}>
            {visibleGames.map(game => (
              <TouchableOpacity key={game.id} style={[styles.gameCard, { backgroundColor: game.color }]} onPress={() => setSelected(game)}>
                <Text style={styles.gameIcon}>{game.icon}</Text>
                <Text style={styles.gameTitle}>{game.title}</Text>
                <Text style={styles.gameCategory}>{game.category}</Text>
                <Text style={styles.playLink}>VIEW GAME  ›</Text>
              </TouchableOpacity>
            ))}
            {visibleGames.length === 0 && <Text style={styles.empty}>No games found in this section yet.</Text>}
          </View>
        )}

        <View style={styles.tip}>
          <Text style={styles.tipIcon}>✨</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>More fun is on the way</Text>
            <Text style={styles.tipCopy}>This is your starter hub. New games and features can be added as the project grows.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.nav}>
        {["Home", "Games", "Racing", "Puzzle"].map(item => (
          <TouchableOpacity key={item} style={styles.navItem} onPress={() => { setSelected(null); setTab(item); }}>
            <Text style={[styles.navLabel, tab === item && styles.navActive]}>{item === "Home" ? "⌂" : item === "Games" ? "▦" : item === "Racing" ? "🏁" : "🧩"}</Text>
            <Text style={[styles.navText, tab === item && styles.navTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#090D1A" },
  header: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  eyebrow: { color: "#8994B3", fontSize: 10, letterSpacing: 3, fontWeight: "800" },
  logo: { color: "#FFFFFF", fontSize: 27, fontWeight: "900", letterSpacing: 1 },
  logoAccent: { color: "#66E3FF" },
  avatar: { width: 44, height: 44, borderRadius: 15, backgroundColor: "#19243E", alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 23 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  hero: { minHeight: 220, borderRadius: 24, backgroundColor: "#182B55", padding: 22, overflow: "hidden", justifyContent: "center" },
  heroTag: { color: "#7CE7FF", fontSize: 9, fontWeight: "900", letterSpacing: 1.4, marginBottom: 12 },
  heroTitle: { color: "white", fontSize: 34, lineHeight: 36, fontWeight: "900", letterSpacing: 1 },
  heroCopy: { color: "#C4D1EE", fontSize: 12, marginTop: 9, maxWidth: 220 },
  primaryButton: { alignSelf: "flex-start", backgroundColor: "#67DDF5", paddingHorizontal: 16, paddingVertical: 11, borderRadius: 12, marginTop: 17 },
  primaryButtonText: { color: "#07111F", fontWeight: "900", fontSize: 10, letterSpacing: 0.7 },
  heroEmoji: { position: "absolute", right: 8, bottom: 13, fontSize: 86, opacity: 0.9 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 25, marginBottom: 13 },
  sectionTitle: { color: "white", fontSize: 19, fontWeight: "800" },
  sectionLink: { color: "#68DFF5", fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  gameCard: { width: "48.2%", minHeight: 164, borderRadius: 19, padding: 14, marginBottom: 12, justifyContent: "flex-end" },
  gameIcon: { fontSize: 36, marginBottom: 13 },
  gameTitle: { color: "white", fontSize: 16, fontWeight: "900" },
  gameCategory: { color: "#D1D8EF", fontSize: 11, marginTop: 3 },
  playLink: { color: "#7DE7FF", fontSize: 9, fontWeight: "900", letterSpacing: 1, marginTop: 13 },
  detailCard: { backgroundColor: "#17223C", padding: 22, borderRadius: 20, alignItems: "flex-start" },
  detailIcon: { fontSize: 62, marginBottom: 12 },
  gameDescription: { color: "#D1D8EF", fontSize: 13, marginTop: 12 },
  note: { color: "#9EABC9", fontSize: 11, marginTop: 12, lineHeight: 17 },
  empty: { color: "#AAB5D0", padding: 18 },
  tip: { backgroundColor: "#141C31", borderRadius: 17, padding: 16, flexDirection: "row", alignItems: "center", marginTop: 10, gap: 12 },
  tipIcon: { fontSize: 26 },
  tipTitle: { color: "white", fontSize: 13, fontWeight: "800" },
  tipCopy: { color: "#AAB5D0", fontSize: 11, lineHeight: 16, marginTop: 4 },
  nav: { flexDirection: "row", backgroundColor: "#11182A", paddingTop: 11, paddingBottom: 10, justifyContent: "space-around", borderTopWidth: 1, borderTopColor: "#202B44" },
  navItem: { alignItems: "center", minWidth: 58 },
  navLabel: { color: "#8290B0", fontSize: 19, fontWeight: "800" },
  navActive: { color: "#68DFF5" },
  navText: { color: "#8290B0", fontSize: 9, marginTop: 3, fontWeight: "700" },
  navTextActive: { color: "#68DFF5" },
});
