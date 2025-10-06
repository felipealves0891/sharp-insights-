//Explorer

export interface Node {
  id: string,
  name: string,
  fullName: string,
  type: string,
  children: Node[]
}

//Value Tracking

export interface SimpleSymbol {
  name: string;
  kind: string;
  type?: string | null;
  containingType?: string | null;
  containingMethod?: string | null;
}

export interface Relation {
  target: SimpleSymbol;
  symbols: SimpleSymbol[];
  constants: string[] | null;
}

export interface TrackingResult {
  symbols: SimpleSymbol[]
  relations: Relation[]
}

// Call Graph

export interface MethodInfo {
  id: string;
  name: string;
  returnType: string;
  visibility: string;
  parameters: string[];
}

export interface CallEdge {
  caller: MethodInfo;
  callee: MethodInfo;
}

export interface CallGraph {
  nodes: MethodInfo[];
  edges: CallEdge[];
}

// Class Diagram

export type Visibility = 'Public' | 'Private' | 'Protected';

export interface Element {
  name: string;
  visibility: Visibility;
}

export interface AttributeElement extends Element {
  type: string;
  genericType: string[];
  isCollection: boolean;
}

export interface MethodElement extends Element {
  returnType: string;
  parameters: AttributeElement[];
}

export interface Interface {
  name: string;
  attributes: AttributeElement[];
  methods: MethodElement[];
}

export interface Class {
  name: string;
  attributes: AttributeElement[];
  methods: MethodElement[];
  interfaces: string[];
  base?: string | null;
}

export type RelationshipType = 'Association' | 'Aggregation' | 'Composition' | 'Inheritance' | 'Dependency';

export interface Relationship {
  origen: string;
  target: string;
  type: RelationshipType;
  multiplicityOrigen: string;
  multiplicityTarget: string;
}

export interface Diagram {
  title: string;
  classes: Class[];
  relationships: Relationship[];
}

export interface AnalysisResult {
  valueTracking: TrackingResult,
  explorer: Node,
  classDiagram: Diagram,
  callGraph: CallGraph
}