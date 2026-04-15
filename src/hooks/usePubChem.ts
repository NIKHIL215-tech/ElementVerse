import { useQuery } from '@tanstack/react-query'

interface PubChemCompound {
  cid: number
  title: string
}

interface PubChemPanelData {
  compounds: PubChemCompound[]
  hazards: string[]
}

export function usePubChem(symbol: string) {
  return useQuery({
    queryKey: ['pubchem-element', symbol],
    enabled: Boolean(symbol),
    staleTime: 1000 * 60 * 60 * 24,
    queryFn: async (): Promise<PubChemPanelData> => {
      const endpoint = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(symbol)}/cids/JSON`
      const response = await fetch(endpoint)
      if (!response.ok) {
        return { compounds: [], hazards: ['Live PubChem compound lookup unavailable for this element right now.'] }
      }

      const data = (await response.json()) as { IdentifierList?: { CID?: number[] } }
      const cids = data.IdentifierList?.CID?.slice(0, 8) ?? []
      if (cids.length === 0) {
        return { compounds: [], hazards: [] }
      }

      const propsResponse = await fetch(
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cids.join(',')}/property/IUPACName,MolecularFormula/JSON`,
      )
      let compounds: PubChemCompound[] = []
      if (propsResponse.ok) {
        const propsData = (await propsResponse.json()) as {
          PropertyTable?: { Row?: Array<{ CID: number; IUPACName?: string; MolecularFormula?: string }> }
        }
        compounds = (propsData.PropertyTable?.Row ?? []).map((row) => ({
          cid: row.CID,
          title: row.IUPACName || row.MolecularFormula || `Compound CID ${row.CID}`,
        }))
      } else {
        compounds = cids.map((cid) => ({ cid, title: `Compound CID ${cid}` }))
      }

      return {
        compounds,
        hazards: [
          'Use standard lab PPE and verify SDS before handling compounds.',
          'Hazard categories vary by oxidation state and compound form.',
        ],
      }
    },
  })
}
