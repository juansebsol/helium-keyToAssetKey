import { PublicKey } from "@solana/web3.js";
import { sha256 } from "js-sha256";
import bs58 from "bs58";

// Helium Entity Manager program
const HEM_PROGRAM_ID = new PublicKey(
  "hemjuPXBpNvggtaUnN1MwT3wrdhttKEfosTcc2P9Pg8"
);

// Helium Sub-DAOs program
const HDAO_PROGRAM_ID = new PublicKey(
  "hdaoVTCqhfHHo75XdAMxBKdUqvq1i5bF23sisBqVgGR"
);

const HNT_MINT = new PublicKey(
  "hntyVP6YFm1Hg25TN9WGLqM12b8TQmcknKrdu1oxWux"
);

function daoKey(mint: PublicKey): PublicKey {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("dao", "utf-8"), mint.toBuffer()],
    HDAO_PROGRAM_ID
  );
  return pda;
}

function keyToAssetKey(
  dao: PublicKey,
  entityKeyStr: string,
  encoding: "b58" | "utf8" = "b58"
): PublicKey {
  let entityKeyBuf: Buffer;

  if (encoding === "b58") {
    entityKeyBuf = Buffer.from(bs58.decode(entityKeyStr));
  } else {
    entityKeyBuf = Buffer.from(entityKeyStr, "utf-8");
  }

  const hash = sha256(entityKeyBuf);
  const hashedEntityKey = Buffer.from(hash, "hex");

  const [pda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("key_to_asset", "utf-8"),
      dao.toBuffer(),
      hashedEntityKey,
    ],
    HEM_PROGRAM_ID
  );

  return pda;
}

// --- CLI ---
const args = process.argv.slice(2);

if (args.length < 1) {
  console.error(
    "Usage: npx ts-node key_to_asset.ts <entity_key_str> [b58|utf8]"
  );
  process.exit(1);
}

const entityKeyStr = args[0];
const encoding = (args[1] as "b58" | "utf8") || "b58";

const dao = daoKey(HNT_MINT);
console.log("DAO:             ", dao.toBase58());
console.log("Encoding:        ", encoding);
console.log("Entity key:      ", entityKeyStr);

const result = keyToAssetKey(dao, entityKeyStr, encoding);
console.log("key_to_asset PDA:", result.toBase58());
