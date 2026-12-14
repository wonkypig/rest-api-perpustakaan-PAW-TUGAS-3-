--
-- PostgreSQL database dump
--

\restrict FOdAs6eAhhBMBbCk0DXJ41AuWEaUge1Rw0c2hS1Lck8jpFs67UMQsEnQrugJb7w

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

-- Started on 2026-12-14 22:06:56

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 17051)
-- Name: buku; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.buku (
    id integer NOT NULL,
    judul character varying(200) NOT NULL,
    penulis character varying(100) NOT NULL,
    isbn character varying(20) NOT NULL,
    kategori character varying(50) NOT NULL
);


ALTER TABLE public.buku OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 17050)
-- Name: buku_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.buku_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.buku_id_seq OWNER TO postgres;

--
-- TOC entry 5027 (class 0 OID 0)
-- Dependencies: 219
-- Name: buku_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.buku_id_seq OWNED BY public.buku.id;


--
-- TOC entry 222 (class 1259 OID 17065)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    nama character varying(100) NOT NULL,
    email character varying(150) NOT NULL,
    password character varying(255) NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 17064)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 5028 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 4861 (class 2604 OID 17054)
-- Name: buku id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.buku ALTER COLUMN id SET DEFAULT nextval('public.buku_id_seq'::regclass);


--
-- TOC entry 4862 (class 2604 OID 17068)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 5019 (class 0 OID 17051)
-- Dependencies: 220
-- Data for Name: buku; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.buku (id, judul, penulis, isbn, kategori) FROM stdin;
3		Budi Santoso	978-602-0001-03	Teknologi
\.


--
-- TOC entry 5021 (class 0 OID 17065)
-- Dependencies: 222
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, nama, email, password) FROM stdin;
1	Budi	budi@mail.com	$2b$10$3JT2OXBQ2LiOvx5hwhbcuer1Pknk0MTraIqH7.jbWlBAtC/sypPGW
2	Siti	siti@mail.com	$2b$10$Q3ZAcc45/ulucKvpu/4s0.ebk0.exFnm74spnYmBuZdS0O0ewzeeK
\.


--
-- TOC entry 5029 (class 0 OID 0)
-- Dependencies: 219
-- Name: buku_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.buku_id_seq', 4, true);


--
-- TOC entry 5030 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 2, true);


--
-- TOC entry 4868 (class 2606 OID 17076)
-- Name: users PK_a3ffb1c0c8416b9fc6f907b7433; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY (id);


--
-- TOC entry 4864 (class 2606 OID 17061)
-- Name: buku PK_cb4aed4ed1c8a34dcbea46cfd83; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.buku
    ADD CONSTRAINT "PK_cb4aed4ed1c8a34dcbea46cfd83" PRIMARY KEY (id);


--
-- TOC entry 4870 (class 2606 OID 17078)
-- Name: users UQ_97672ac88f789774dd47f7c8be3; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE (email);


--
-- TOC entry 4866 (class 2606 OID 17063)
-- Name: buku UQ_aaea5195741a76b6902f838033d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.buku
    ADD CONSTRAINT "UQ_aaea5195741a76b6902f838033d" UNIQUE (isbn);


-- Completed on 2026-12-14 22:06:57

--
-- PostgreSQL database dump complete
--

\unrestrict FOdAs6eAhhBMBbCk0DXJ41AuWEaUge1Rw0c2hS1Lck8jpFs67UMQsEnQrugJb7w

