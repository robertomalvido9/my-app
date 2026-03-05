import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
import warnings
warnings.filterwarnings('ignore')

# ── 1. Raw data ─────────────────────────────────────────────────────────────
rows = [
    (40,"Terpel","Energía / Retail","Colombia","Bogotá",4000,"Mariana Castro","VP de Transformación Digital","m.castro@terpel.com",71,"MEDIUM",24000),
    (13,"Alpina","Alimentos / Lácteos","Colombia","Bogotá",8000,"Sandra Bermúdez","Gerente de Innovación","s.bermudez@alpina.com",72,"MEDIUM",28000),
    (31,"Grupo Clarín","Media / Digital","Argentina","Buenos Aires",7000,"Natalia Álvarez","Director Transformación Digital","n.alvarez@grupoclarin.com",74,"MEDIUM",30000),
    (12,"Porvenir (AFP)","Pensiones / Finanzas","Colombia","Bogotá",3500,"Mauricio Guzmán","Director de Tecnología","m.guzman@porvenir.com.co",75,"MEDIUM",28000),
    (19,"Televisa Univisión","Media / Entretenimiento","México","CDMX",12000,"Valentina Cruz","VP Transformación Digital","v.cruz@televisaunivision.com",75,"MEDIUM",40000),
    (14,"Universidad de los Andes","Educación Superior","Colombia","Bogotá",4000,"Carlos A. Ospina","Vicerrector Digital","c.ospina@uniandes.edu.co",76,"MEDIUM",25000),
    (36,"Naturgy","Energía","España","Barcelona",7200,"Pilar Sanz","CDO – Chief Digital Officer","p.sanz@naturgy.com",77,"HIGH",55000),
    (10,"EPM","Utilities / Energía","Colombia","Medellín",15000,"Hernando Castro","Gerente Transformación Digital","h.castro@epm.com.co",78,"HIGH",60000),
    (29,"Telecom Argentina","Telecomunicaciones","Argentina","Buenos Aires",16000,"Florencia Molina","Chief Digital Officer","f.molina@telecom.com.ar",78,"HIGH",42000),
    (39,"Interbank Perú","Banca","Perú","Lima",8000,"Lucía Mendoza","Gerente de Innovación","l.mendoza@interbank.pe",78,"HIGH",36000),
    (38,"Copa Airlines","Aerolíneas","Panamá","Ciudad de Panamá",9500,"Roberto Morales","Director Transformación Digital","r.morales@copaair.com",79,"HIGH",42000),
    (9,"Grupo Nutresa","Alimentos y Bebidas","Colombia","Medellín",45000,"Adriana Restrepo","VP Digital y Tecnología","a.restrepo@grupnutresa.com",80,"HIGH",52000),
    (18,"Liverpool","Retail","México","CDMX",35000,"Sofía Martínez","Gerente Digital & e-Commerce","s.martinez@liverpool.com.mx",80,"HIGH",45000),
    (35,"El Corte Inglés","Retail","España","Madrid",87000,"Javier Blanco","Director Transformación Digital","j.blanco@elcorteingles.es",80,"HIGH",65000),
    (28,"YPF","Energía / Oil & Gas","Argentina","Buenos Aires",18000,"Gustavo Rodríguez","Gerente Transformación Digital","g.rodriguez@ypf.com",81,"HIGH",68000),
    (8,"Cementos Argos","Manufactura","Colombia","Medellín",6500,"Luis F. Montoya","Gerente de Innovación","lf.montoya@argos.co",82,"HIGH",38000),
    (24,"Banco Santander Chile","Banca","Chile","Santiago",9000,"Camila Soto","Director de Innovación","c.soto@santander.cl",82,"HIGH",40000),
    (25,"Sonda","TI / Consultoría","Chile","Santiago",22000,"Rodrigo Contreras","VP de Soluciones IA","r.contreras@sonda.com",82,"HIGH",45000),
    (17,"Grupo Bimbo","Alimentos","México","CDMX",140000,"Daniel Hernández","Director de Innovación Digital","d.hernandez@grupobimbo.com",83,"HIGH",80000),
    (37,"MAPFRE","Seguros","España","Madrid",35000,"Antonio Jiménez","Director Digital e Innovación","a.jimenez@mapfre.com",83,"HIGH",60000),
    (21,"LATAM Airlines","Aerolíneas","Chile","Santiago",32000,"Andrés Fuentes","Director Digital & Data","a.fuentes@latam.com",84,"HIGH",62000),
    (26,"Cencosud","Retail / Finanzas","Chile","Santiago",130000,"Verónica Pérez","CTO Retail","v.perez@cencosud.com",84,"HIGH",85000),
    (7,"Davivienda","Banca","Colombia","Bogotá",13000,"Catalina Vargas","CDO – Chief Data Officer","c.vargas@davivienda.com",85,"HIGH",42000),
    (16,"Cemex","Manufactura","México","Monterrey",43000,"Francisco López","Chief Digital & IT Officer","fj.lopez@cemex.com",85,"HIGH",70000),
    (34,"Inditex (Zara)","Retail / Moda","España","A Coruña",162000,"Beatriz González","Director Innovación Tecnológica","b.gonzalez@inditex.com",85,"HIGH",100000),
    (6,"Claro Colombia","Telecomunicaciones","Colombia","Bogotá",15000,"Roberto Peñaloza","Director de Tecnología","r.penaloza@claro.com.co",86,"HIGH",48000),
    (20,"Banorte","Banca","México","Monterrey",28000,"Ricardo Lozano","CDO – Chief Digital Officer","r.lozano@banorte.com",86,"HIGH",58000),
    (22,"Falabella","Retail / Finanzas","Chile","Santiago",60000,"Javiera Rojas","Chief Technology Officer","j.rojas@falabella.com",86,"HIGH",58000),
    (5,"Grupo Éxito","Retail","Colombia","Medellín",35000,"Paula Herrera","Gerente Transformación Digital","p.herrera@grupoexito.com",87,"HIGH",50000),
    (11,"Rappi","Tech / Delivery","Colombia","Bogotá",5000,"Andrea Vargas","VP de AI Engineering","a.vargas@rappi.com",87,"HIGH",48000),
    (4,"Avianca","Aerolíneas","Colombia","Bogotá",8000,"Jorge Ramírez","Director de Innovación","j.ramirez@avianca.com",88,"HIGH",40000),
    (15,"BBVA México","Banca","México","CDMX",25000,"Isabella Moreno","Director de Innovación IA","i.moreno@bbva.mx",88,"HIGH",55000),
    (30,"Globant","Tech / Consultoría","Argentina","Buenos Aires",27000,"Ezequiel Torres","Director AI Practice","e.torres@globant.com",88,"HIGH",65000),
    (23,"Codelco","Minería","Chile","Santiago",14000,"Ricardo Núñez","VP Transformación Digital","r.nunez@codelco.com",89,"HIGH",75000),
    (33,"Telefónica España","Telecomunicaciones","España","Madrid",110000,"Carmen Ruiz","Chief AI Officer","c.ruiz@telefonica.com",89,"HIGH",95000),
    (3,"Ecopetrol","Energía / Oil & Gas","Colombia","Bogotá",10000,"Alejandro García","VP Transformación Digital","a.garcia@ecopetrol.com.co",90,"HIGH",65000),
    (27,"MercadoLibre","E-commerce / Fintech","Argentina","Buenos Aires",45000,"Santiago Ponce","VP de AI & Data","s.ponce@mercadolibre.com",90,"HIGH",90000),
    (2,"Grupo Sura","Seguros / Finanzas","Colombia","Medellín",46000,"María F. López","Chief Digital Officer","mf.lopez@gruposura.com",92,"HIGH",55000),
    (32,"Santander España","Banca","España","Madrid",200000,"Miguel López","VP Transformación IA","ml.lopez@santander.com",92,"HIGH",120000),
    (1,"Bancolombia","Banca","Colombia","Medellín",28000,"Carlos Martínez","Director de Innovación Digital","c.martinez@bancolombia.com",95,"HIGH",45000),
]

cols = ["ID","Empresa","Sector","País","Ciudad","Empleados","Contacto","Cargo","Email","Score","Prioridad","Deal_USD"]
df = pd.DataFrame(rows, columns=cols)

# ── 2. Feature engineering ───────────────────────────────────────────────────
# Encode categorical features
le_sector  = LabelEncoder()
le_pais    = LabelEncoder()
le_prio    = LabelEncoder()

df["Sector_enc"]    = le_sector.fit_transform(df["Sector"])
df["Pais_enc"]      = le_pais.fit_transform(df["País"])
df["Prioridad_enc"] = le_prio.fit_transform(df["Prioridad"])   # MEDIUM=0, HIGH=1

# Numeric features for clustering
features = ["Score", "Deal_USD", "Empleados", "Sector_enc", "Pais_enc", "Prioridad_enc"]
X = df[features].copy()

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# ── 3. Optimal k via Elbow + Silhouette ─────────────────────────────────────
inertias, sil_scores = [], []
k_range = range(2, 9)

for k in k_range:
    km = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = km.fit_predict(X_scaled)
    inertias.append(km.inertia_)
    sil_scores.append(silhouette_score(X_scaled, labels))

best_k_sil = k_range.start + int(np.argmax(sil_scores))
best_sil = max(sil_scores)

# Enforce minimum k=4 for actionable business segmentation
best_k = max(best_k_sil, 4)

print("\nSilhouette scores by k:")
for k, s in zip(k_range, sil_scores):
    marker = " <- best silhouette" if k == best_k_sil else ""
    if k == best_k and best_k != best_k_sil:
        marker += " <- selected (business segmentation)"
    print(f"  k={k}: {s:.4f}{marker}")

print(f"\nUsing k={best_k}")

# ── 4. Final clustering ──────────────────────────────────────────────────────
km_final = KMeans(n_clusters=best_k, random_state=42, n_init=10)
df["Cluster"] = km_final.fit_predict(X_scaled)

# ── 5. Cluster labels (descriptive) ─────────────────────────────────────────
cluster_stats = df.groupby("Cluster").agg(
    N=("Empresa","count"),
    Score_medio=("Score","mean"),
    Deal_USD_medio=("Deal_USD","mean"),
    Empleados_medio=("Empleados","mean"),
    Paises=("País", lambda x: ", ".join(sorted(x.unique()))),
    Sectores=("Sector", lambda x: ", ".join(sorted(x.unique())[:3])),
).round(0)

print("\nResumen por cluster:")
print(cluster_stats.to_string())

# Auto-label clusters by score tier
def label_cluster(row):
    s = row["Score_medio"]
    d = row["Deal_USD_medio"]
    e = row["Empleados_medio"]
    if s >= 88 and d >= 65000:
        return "ULTRA PRIORITY - Alto score y deal premium"
    elif s >= 84 and d >= 50000:
        return "HIGH VALUE - Score alto y gran empresa"
    elif s >= 80:
        return "GROWTH - Score medio-alto con potencial"
    elif s >= 77:
        return "WARM - Score moderado en desarrollo"
    else:
        return "NURTURE - Score bajo, cultivar relacion"

cluster_labels = {}
for cid, row in cluster_stats.iterrows():
    cluster_labels[cid] = label_cluster(row)

df["Cluster_Label"] = df["Cluster"].map(cluster_labels)

# ── 6. Export CSV ────────────────────────────────────────────────────────────
output_cols = [
    "Cluster", "Cluster_Label",
    "ID", "Empresa", "Sector", "País", "Ciudad", "Empleados",
    "Contacto", "Cargo", "Email",
    "Score", "Prioridad", "Deal_USD",
]

out_path = r"C:\Users\r_mal\claude-projects\leads_clusters.csv"
df[output_cols].sort_values(["Cluster", "Score"], ascending=[True, False]).to_csv(
    out_path, index=False, encoding="utf-8-sig"
)

print(f"\nCSV guardado en: {out_path}")
print(f"\nDistribucion final de clusters:")
print(df.groupby(["Cluster","Cluster_Label"]).size().rename("Leads").to_string())
