import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({

  page: {
    padding: 30,
    backgroundColor: "#0f172a",
    color: "#fff",
    fontSize: 12,
  },

  title: {
    fontSize: 22,
    marginBottom: 10,
    color: "#38bdf8",
  },

  section: {
    marginBottom: 10,
  },

  heading: {
    fontSize: 14,
    marginBottom: 5,
    color: "#a78bfa",
  },

  text: {
    marginBottom: 3,
  },

});

const ResumePDF = () => (

  <Document>

    <Page size="A4" style={styles.page}>

      <View style={styles.section}>
        <Text style={styles.title}>Mahdi Hasan</Text>
        <Text>Full Stack Developer (Next.js | MERN)</Text>
        <Text>Email: mahdihasan.code@gmail.com</Text>
        <Text>Phone: 01400596304</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Professional Summary</Text>
        <Text style={styles.text}>
          Full Stack Developer with experience in Next.js, React, Node.js and MongoDB.
          Passionate about building modern UI/UX applications.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Skills</Text>
        <Text>React, Next.js, Node.js, Express, MongoDB, Tailwind CSS, Framer Motion</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Projects</Text>
        <Text>Book Hive, Dragon News, KeenKeeper, Book Vibe, DigiTools Platform</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Education</Text>
        <Text>Madrasa Background (Islamic Studies + General Knowledge)</Text>
      </View>

    </Page>

  </Document>

);

export default ResumePDF;