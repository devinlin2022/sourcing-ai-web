import { Route, Routes } from 'react-router-dom'
import { Gate } from './Shell'
import { Home } from '@/features/home/Home'
import { CategoryList, CategoryDetail } from '@/features/category-watch/CategoryWatch'
import { BenchmarkDetail, BenchmarkWizard } from '@/features/category-watch/Benchmark'
import { RfpList, RfpEditor } from '@/features/category-watch/Rfp'
import { SupplierWatch, DiscoveryWizard, DiscoveryResults, Shortlist } from '@/features/supplier-watch/SupplierWatch'
import { SupplierProfile } from '@/features/supplier-watch/SupplierProfile'
import { ThoughtLeadership } from '@/features/thought-leadership/ThoughtLeadership'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Gate />}>
        <Route index element={<Home />} />

        <Route path="category-watch">
          <Route index element={<CategoryList />} />
          <Route path=":slug">
            <Route index element={<CategoryDetail />} />
            <Route path="benchmark/:group" element={<BenchmarkDetail />} />
            <Route path="benchmark/:group/build" element={<BenchmarkWizard />} />
            <Route path="rfp" element={<RfpList />} />
            <Route path="rfp/:sessionId" element={<RfpEditor />} />
          </Route>
        </Route>

        <Route path="supplier-watch">
          <Route index element={<SupplierWatch />} />
          <Route path="discovery" element={<DiscoveryWizard />} />
          <Route path="discovery/results" element={<DiscoveryResults />} />
          <Route path="shortlist" element={<Shortlist />} />
          <Route path="suppliers/:id" element={<SupplierProfile />} />
        </Route>

        <Route path="thought-leadership" element={<ThoughtLeadership />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
